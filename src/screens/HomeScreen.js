import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import Screen from '../components/Screen';
import { colors } from '../theme/colors';
import { useNavigation } from '@react-navigation/native';
export default function HomeScreen() {
  const navigation = useNavigation();
  return (
    <Screen>
      <View style={styles.content}>
        <Text style={styles.title}>My World</Text>
        <Text style={styles.subtitle}>Начален екран</Text>
        <Button title="Отвори картата на света" onPress={() => navigation.navigate('WorldMap')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});


