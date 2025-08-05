import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileTest() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Test Page</Text>
      <Text style={styles.subtitle}>If you can see this, the Profile tab routing works!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3898b3',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
