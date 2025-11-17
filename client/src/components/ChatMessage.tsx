interface ChatMessageProps {
  author: string;
  text: string;
  timestamp: string;
  isTeacher: boolean;
}

export default function ChatMessage({ author, text, timestamp, isTeacher }: ChatMessageProps) {
  return (
    <div className={`flex ${isTeacher ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-xs ${isTeacher ? 'items-start' : 'items-end'}`}>
        <div className="text-xs text-[#5F6368] mb-1 px-3">
          {author} • {timestamp}
        </div>
        <div
          data-testid={`message-${isTeacher ? 'teacher' : 'student'}`}
          className={`px-4 py-2 rounded-2xl ${
            isTeacher
              ? 'bg-[#E8F0FE] text-[#202124] rounded-tl-none'
              : 'bg-[#1967D2] text-white rounded-tr-none'
          }`}
        >
          <p className="text-sm">{text}</p>
        </div>
      </div>
    </div>
  );
}
