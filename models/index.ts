export interface Exercicio {
  exercicio: string;
  series: number;
  repeticoes: number;
}

export interface AnswerType  {
  motivacao: string;
  treino: Exercicio[];
}