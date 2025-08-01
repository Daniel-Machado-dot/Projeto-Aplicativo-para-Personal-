// screens/projetos/loginAluno.js
import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { AlunoContext } from '../../contexts/AlunoContext';

export default function LoginAluno({ navigation }) {
  const [cpf, setCpf] = useState('');
  const { alunos } = useContext(AlunoContext); // pega a lista de alunos do contexto

  const acessarPainelAluno = () => {
    const alunoEncontrado = alunos.find((aluno) => aluno.cpf === cpf);
    if (!alunoEncontrado) {
      Alert.alert('Erro', 'Aluno não encontrado.');
      return;
    }

    navigation.navigate('PainelAluno', { aluno: alunoEncontrado });
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Digite seu CPF"
        value={cpf}
        onChangeText={setCpf}
        keyboardType="numeric"
        style={{ backgroundColor: '#fff', padding: 10, marginBottom: 20 }}
      />
      <Button title="Entrar como Aluno" onPress={acessarPainelAluno} />
    </View>
  );
}
