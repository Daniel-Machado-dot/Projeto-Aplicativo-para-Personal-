import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TelaInicial({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bem-vindo ao App do Personal</Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('CadastroAluno')}
      >
        <Text style={styles.textoBotao}>Sou Aluno</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, { backgroundColor: '#34495e' }]}
        onPress={() => navigation.navigate('TelaProfessor')}
      >
        <Text style={styles.textoBotao}>Sou Professor</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#2c3e50',
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#27ae60',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 20,
    width: '80%',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
});
  

<Button
  title="Área do Aluno"
  onPress={() => navigation.navigate('LoginAluno', { alunos: alunosGlobais })}
  color="#3498db"
/>
