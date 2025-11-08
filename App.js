import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import Importer from './src/components/Importer';
import Library from './src/components/Library';
import GameScreen from './src/screens/GameScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'مراجع الشطرنج' }}
        />
        <Stack.Screen 
          name="Importer" 
          component={Importer}
          options={{ title: 'استيراد مباراة' }}
        />
        <Stack.Screen 
          name="Library" 
          component={Library}
          options={{ title: 'مكتبة المباريات' }}
        />
        <Stack.Screen 
          name="Game" 
          component={GameScreen}
          options={{ title: 'لعبة الشطرنج' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}