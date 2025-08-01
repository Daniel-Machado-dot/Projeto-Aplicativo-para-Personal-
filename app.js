// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaInicial from './screens/projetos/telainicial';
import Planos from './screens/projetos/planos';
import LoginProfessor from './screens/projetos/loginProfessor';
import PainelProfessor from './screens/projetos/painelprofessor';
import LoginAluno from './screens/projetos/loginAluno';
import PainelAluno from './screens/projetos/painelAluno';

import { AlunoProvider } from '.contexts/AlunoContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AlunoProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="TelaInicial">
          <Stack.Screen name="TelaInicial" component={TelaInicial} />
          <Stack.Screen name="Planos" component={Planos} />
          <Stack.Screen name="LoginProfessor" component={LoginProfessor} />
          <Stack.Screen name="PainelProfessor" component={PainelProfessor} />
          <Stack.Screen name="LoginAluno" component={LoginAluno} />
          <Stack.Screen name="PainelAluno" component={PainelAluno} />
        </Stack.Navigator>
      </NavigationContainer>
    </AlunoProvider>
  );
}
