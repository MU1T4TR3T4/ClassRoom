import StudentItem from '../StudentItem';

export default function StudentItemExample() {
  return (
    <div className="p-6 bg-white space-y-2">
      <StudentItem
        id="1"
        name="Guilherme Schirmer da Costa"
        avatar="G"
        color="#5F6368"
        isTeacher
      />
      <StudentItem
        id="2"
        name="Eduard Gainá Müller Schäfer"
        avatar="E"
        color="#E91E63"
      />
    </div>
  );
}
