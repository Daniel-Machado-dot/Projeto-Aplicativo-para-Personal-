import React, { createContext, useState } from 'react';

export const AlunoContext = createContext();

export function AlunoProvider({ children }) {
  const [alunos, setAlunos] = useState([]);

  const adicionarAluno = (aluno) => {
    const alunoComDados = {
      ...aluno,
      treino: [],
      dieta: '',
    };
    setAlunos((prev) => [...prev, alunoComDados]);
  };

  const adicionarExercicioAoAluno = (cpf, exercicio) => {
    setAlunos((prevAlunos) =>
      prevAlunos.map((aluno) =>
        aluno.cpf === cpf
          ? { ...aluno, treino: [...(aluno.treino || []), exercicio] }
          : aluno
      )
    );
  };

  const atualizarDietaDoAluno = (cpf, novaDieta) => {
    setAlunos((prevAlunos) =>
      prevAlunos.map((aluno) =>
        aluno.cpf === cpf ? { ...aluno, dieta: novaDieta } : aluno
      )
    );
  };

  const buscarAlunoPorCpf = (cpf) => {
    return alunos.find((a) => a.cpf === cpf);
  };

  return (
    <AlunoContext.Provider
      value={{
        alunos,
        adicionarAluno,
        adicionarExercicioAoAluno,
        atualizarDietaDoAluno,
        buscarAlunoPorCpf,
      }}
    >
      {children}
    </AlunoContext.Provider>
  );
}