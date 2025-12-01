import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import { colors } from '../theme/colors';
import WorldMap from '../screens/WorldMap';

const Stack = createNativeStackNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    border: colors.border,
    text: colors.textPrimary,
    primary: colors.primary,
  },
};

export default function AppNavigation() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Начало' }} />
        <Stack.Screen name="WorldMap" component={WorldMap} options={{ title: 'Карта на света' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


