export interface Class {
  id: string;
  name: string;
  teacher: string;
  color: string;
  schedule: string;
  code: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  type: 'text' | 'pdf' | 'video';
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'graded' | 'pending' | 'missing';
  grade?: number;
  maxGrade: number;
  postedDate: string;
}

export interface ChatMessage {
  id: string;
  author: string;
  text: string;
  timestamp: string;
  isTeacher: boolean;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

export const classData: Class = {
  id: 'matematica-basica',
  name: 'Matemática Básica',
  teacher: 'Prof. Demo',
  color: '#1967D2',
  schedule: 'Segunda-feira | 19:30 até 22:30 | 2250172',
  code: '2250172'
};

export const lessons: Lesson[] = [
  {
    id: '1',
    title: 'Aula 1: Introdução aos números',
    description: 'Nesta aula vamos aprender sobre os diferentes tipos de números',
    content: 'Os números fazem parte do nosso dia a dia. Nesta introdução, vamos conhecer os números naturais, inteiros, racionais e reais. Cada conjunto numérico tem suas características específicas e aplicações práticas.',
    type: 'text'
  },
  {
    id: '2',
    title: 'Aula 2: Operações básicas',
    description: 'Adição, subtração, multiplicação e divisão',
    content: 'documento-operacoes-basicas.pdf',
    type: 'pdf'
  },
  {
    id: '3',
    title: 'Aula 3: Exercícios básicos',
    description: 'Pratique o que aprendeu com exercícios',
    content: 'Lista de exercícios para praticar as operações básicas da matemática.',
    type: 'text'
  }
];

export const activities: Activity[] = [
  {
    id: '1',
    title: 'Quiz Inicial',
    description: 'Avaliação inicial sobre conhecimentos básicos de matemática',
    dueDate: '22:30',
    status: 'graded',
    grade: 8.5,
    maxGrade: 10,
    postedDate: '3 de nov.'
  },
  {
    id: '2',
    title: 'Trabalho G2 Final',
    description: 'Trabalho final da disciplina',
    dueDate: '24 de...',
    status: 'pending',
    maxGrade: 10,
    postedDate: '27 de out.'
  },
  {
    id: '3',
    title: 'Produção de mockup',
    description: 'Criar um mockup de interface',
    dueDate: '22:30',
    status: 'graded',
    grade: 9.0,
    maxGrade: 10,
    postedDate: '10 de nov.'
  }
];

export const chatMessages: ChatMessage[] = [
  {
    id: '1',
    author: 'Professor',
    text: 'Bem-vindos à turma!',
    timestamp: '10:30',
    isTeacher: true
  },
  {
    id: '2',
    author: 'Aluno',
    text: 'Obrigado, professor!',
    timestamp: '10:35',
    isTeacher: false
  },
  {
    id: '3',
    author: 'Professor',
    text: 'Qualquer dúvida podem mandar mensagem.',
    timestamp: '10:40',
    isTeacher: true
  }
];

export const students: Student[] = [
  {
    id: '1',
    name: 'Sala de Aula FACCAT',
    avatar: 'S',
    color: '#1976D2'
  },
  {
    id: '2',
    name: 'Guilherme Schirmer da Costa',
    avatar: 'G',
    color: '#5F6368'
  },
  {
    id: '3',
    name: 'Eduard Gainá Müller Schäfer',
    avatar: 'E',
    color: '#E91E63'
  },
  {
    id: '4',
    name: 'Yasmim Camargo Thomé',
    avatar: 'Y',
    color: '#202124'
  },
  {
    id: '5',
    name: 'Maria Clara Melo Galmarini',
    avatar: 'M',
    color: '#E91E63'
  }
];
