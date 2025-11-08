import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { pgnParser } from '../lib/pgn';
import { persistence } from '../lib/persistence';
import { v4 as uuidv4 } from 'uuid';

export default function Importer({ navigation }) {
  const [pgnText, setPgnText] = useState('');
  const [gameName, setGameName] = useState('');
  const [userColor, setUserColor] = useState('white');

  const handleImport = async () => {
    if (!pgnText.trim()) {
      Alert.alert('خطأ', 'الرجاء إدخال نص PGN');
      return;
    }

    const result = pgnParser.parsePGN(pgnText);
    
    if (!result.success) {
      Alert.alert('خطأ في PGN', result.error);
      return;
    }

    const newGame = {
      id: uuidv4(),
      name: gameName || `مباراة ${new Date().toLocaleDateString()}`,
      raw_pgn: pgnText,
      moves: result.moves,
      meta: {
        length: result.moves.length,
        importedAt: new Date().toISOString(),
        userPlaysAs: userColor,
        headers: result.headers
      }
    };

    const saved = await persistence.addGame(newGame);
    
    if (saved) {
      Alert.alert('نجاح', 'تم استيراد المباراة بنجاح');
      navigation.goBack();
    } else {
      Alert.alert('خطأ', 'فشل في حفظ المباراة');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>اسم المباراة:</Text>
      <TextInput
        style={styles.input}
        value={gameName}
        onChangeText={setGameName}
        placeholder="أدخل اسم المباراة"
      />

      <Text style={styles.label}>نص PGN:</Text>
      <TextInput
        style={[styles.input, styles.pgnInput]}
        value={pgnText}
        onChangeText={setPgnText}
        placeholder="الصق نص PGN هنا..."
        multiline
        numberOfLines={10}
        textAlignVertical="top"
      />

      <Text style={styles.label}>ألعب ك:</Text>
      <View style={styles.colorPicker}>
        {['white', 'black', 'random'].map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorOption,
              userColor === color && styles.selectedColor
            ]}
            onPress={() => setUserColor(color)}
          >
            <Text style={styles.colorText}>
              {color === 'white' ? '⚪ أبيض' : 
               color === 'black' ? '⚫ أسود' : '🎲 عشوائي'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.importButton} onPress={handleImport}>
        <Text style={styles.importButtonText}>استيراد المباراة</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  pgnInput: {
    height: 200,
    textAlignVertical: 'top',
  },
  colorPicker: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  colorOption: {
    flex: 1,
    padding: 12,
    margin: 5,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedColor: {
    backgroundColor: '#b58863',
  },
  colorText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  importButton: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  importButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});