import React from 'react';
import { View, Text, Button, StyleSheet, Alert, Linking } from 'react-native';

export default function Planos({ route }) {
  const { nome, cpf } = route.params;

  const numeroProfessor = '+55 99 9162-4230'; // Substitua pelo número real com DDD

  const confirmarPlano = () => {
    const mensagem = `Olá, e chamo ${nome} - CPF ${cpf}. Assinei o plano trimestral e gostaria de saber como funcionaria`;
    const url = `https://wa.me/559991624230?text=${encodeURIComponent(mensagem)}`;

    Linking.openURL(url).catch(() => {
      Alert.alert('Erro', 'Não foi possível abrir o WhatsApp');
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Escolha seu Plano</Text>
      <Text style={styles.plano}>📅 Plano Trimestral - R$ 120,00</Text>
      <Button title="Confirmar e Falar com o Professor" onPress={confirmarPlano} color="#2ecc71" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  plano: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
  },
});