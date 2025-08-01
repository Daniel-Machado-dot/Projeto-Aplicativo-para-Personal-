import React, { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { AlunoContext } from '../../contexts/AlunoContext';

export default function PainelAluno({ route }) {
  const { cpf } = route.params;
  const { buscarAlunoPorCpf } = useContext(AlunoContext);

  const aluno = buscarAlunoPorCpf(cpf);

  if (!aluno) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Aluno não encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Treino de {aluno.nome}</Text>

      {aluno.treino && aluno.treino.length > 0 ? (
        aluno.treino.map((ex, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.nome}>{ex.nome}</Text>
            <Text style={styles.series}>Séries: {ex.series}</Text>
            {ex.obs ? <Text style={styles.obs}>📝 {ex.obs}</Text> : null}
            {ex.link ? <Text style={styles.link}>📺 {ex.link}</Text> : null}
          </View>
        ))
      ) : (
        <Text style={{ textAlign: 'center' }}>Nenhum exercício disponível.</Text>
      )}

      {aluno.dieta ? (
        <View style={styles.card}>
          <Text style={styles.titulo}>🍽 Dieta</Text>
          <Text>{aluno.dieta}</Text>
        </View>
      ) : (
        <Text style={{ textAlign: 'center' }}>Nenhuma dieta disponível.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  series: {
    fontSize: 16,
    color: '#2c3e50',
  },
  obs: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#7f8c8d',
  },
  link: {
    fontSize: 14,
    color: '#2980b9',
  },
});