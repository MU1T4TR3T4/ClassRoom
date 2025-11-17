import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  return (
    <div className="p-6 bg-white space-y-4">
      <ChatMessage
        author="Professor"
        text="Bem-vindos à turma!"
        timestamp="10:30"
        isTeacher={true}
      />
      <ChatMessage
        author="Aluno"
        text="Obrigado, professor!"
        timestamp="10:35"
        isTeacher={false}
      />
    </div>
  );
}
