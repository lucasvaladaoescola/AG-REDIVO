import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CardUsuario({ usuario }) {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{usuario.nome}</Text>
      <Text>{usuario.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    elevation: 3,
  },
  nome: {
    fontWeight: 'bold',
  },
});