import React, { useState } from 'react';
import { View, Button, FlatList } from 'react-native';
import CardUsuario from '../components/CardUsuario';

export default function HomeScreen({ navigation }) {
  const [usuarios, setUsuarios] = useState([]);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button
        title="Cadastrar Usuário"
        onPress={() => navigation.navigate('Cadastro', { setUsuarios })}
      />

      <FlatList
        data={usuarios}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <CardUsuario usuario={item} />}
      />
    </View>
  );
}