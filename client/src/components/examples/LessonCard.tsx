import LessonCard from '../LessonCard';

export default function LessonCardExample() {
  return (
    <div className="p-6 bg-[#F1F3F4] space-y-4">
      <LessonCard
        id="1"
        title="Aula 1: Introdução aos números"
        description="Nesta aula vamos aprender sobre os diferentes tipos de números"
        type="text"
        onClick={() => console.log('Lesson clicked')}
      />
      <LessonCard
        id="2"
        title="Aula 2: Operações básicas"
        description="Adição, subtração, multiplicação e divisão"
        type="pdf"
        onClick={() => console.log('Lesson clicked')}
      />
    </div>
  );
}
