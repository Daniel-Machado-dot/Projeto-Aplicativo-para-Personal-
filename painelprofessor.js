import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { AlunoContext } from '../../contexts/AlunoContext';

export default function PainelProfessor() {
  const { alunos, adicionarExercicioAoAluno, atualizarDietaDoAluno } =
    useContext(AlunoContext);

  const [cpfSelecionado, setCpfSelecionado] = useState('');
  const [nomeExercicio, setNomeExercicio] = useState('');
  const [series, setSeries] = useState('');
  const [obs, setObs] = useState('');
  const [link, setLink] = useState('');
  const [novaDieta, setNovaDieta] = useState('');

  const adicionarExercicio = () => {
    if (!cpfSelecionado || !nomeExercicio || !series) {
      Alert.alert('Erro', 'Preencha CPF, exercício e séries.');
      return;
    }

    const aluno = alunos.find((a) => a.cpf === cpfSelecionado);
    if (!aluno) {
      Alert.alert('Erro', 'Aluno não encontrado.');
      return;
    }

    const exercicio = {
      nome: nomeExercicio,
      series,
      obs,
      link,
    };

    adicionarExercicioAoAluno(cpfSelecionado, exercicio);
    setNomeExercicio('');
    setSeries('');
    setObs('');
    setLink('');
    Alert.alert('Sucesso', 'Exercício adicionado!');
  };

  const salvarDieta = () => {
    if (!cpfSelecionado || !novaDieta) {
      Alert.alert('Erro', 'Preencha CPF e a dieta');
      return;
    }

    const aluno = alunos.find((a) => a.cpf === cpfSelecionado);
    if (!aluno) {
      Alert.alert('Erro', 'Aluno não encontrado');
      return;
    }

    atualizarDietaDoAluno(cpfSelecionado, novaDieta);
    setNovaDieta('');
    Alert.alert('Sucesso', 'Dieta atualizada!');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Painel do Professor</Text>

      <TextInput
        style={styles.input}
        placeholder="CPF do aluno"
        value={cpfSelecionado}
        onChangeText={setCpfSelecionado}
        keyboardType="numeric"
      />

      <Text style={styles.subtitulo}>Adicionar Exercício</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do exercício"
        value={nomeExercicio}
        onChangeText={setNomeExercicio}
      />
      <TextInput
        style={styles.input}
        placeholder="Séries (ex: 3x12)"
        value={series}
        onChangeText={setSeries}
      />
      <TextInput
        style={styles.input}
        placeholder="Observação (opcional)"
        value={obs}
        onChangeText={setObs}
      />
      <TextInput
        style={styles.input}
        placeholder="Link do vídeo (opcional)"
        value={link}
        onChangeText={setLink}
      />
      <Button title="Adicionar Exercício" onPress={adicionarExercicio} color="#27ae60" />

      <Text style={styles.subtitulo}>Adicionar Dieta</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Dieta do aluno"
        multiline
        numberOfLines={4}
        value={novaDieta}
        onChangeText={setNovaDieta}
      />
      <Button title="Salvar Dieta" onPress={salvarDieta} color="#8e44ad" />

      <Text style={styles.subtitulo}>Alunos cadastrados:</Text>
      <FlatList
        data={alunos}
        keyExtractor={(item) => item.cpf}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.cpf}>CPF: {item.cpf}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cpf: {
    fontSize: 16,
    color: '#7f8c8d',
  },
});