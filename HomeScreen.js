import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>♞ مراجع الشطرنج</Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Importer')}
      >
        <Text style={styles.buttonText}>استيراد مباراة جديدة</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Library')}
      >
        <Text style={styles.buttonText}>مكتبة المباريات</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.demoButton]}
        onPress={() => navigation.navigate('Game')}
      >
        <Text style={styles.buttonText}>تجربة اللعبة (تجريبي)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  button: {
    backgroundColor: '#b58863',
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  demoButton: {
    backgroundColor: '#27ae60',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});