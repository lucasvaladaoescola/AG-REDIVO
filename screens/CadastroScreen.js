import React, { useState } from 'react';
import { View, Button, Alert } from 'react-native';
import Input from '../components/Input';

export default function CadastroScreen({ route, navigation }) {
  const { setUsuarios } = route.params;

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  const salvar = () => {
    if (!nome || !email) {
      Alert.alert("Preencha todos os campos!");
      return;
    }

    setUsuarios(prev => [...prev, { nome, email }]);
    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <Input placeholder="Nome" value={nome} onChangeText={setNome} />
      <Input placeholder="Email" value={email} onChangeText={setEmail} />

      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}