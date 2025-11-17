import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isCurrentUser: boolean;
}

interface ConversationViewProps {
  personName: string;
  personAvatar: string;
  personColor: string;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

export default function ConversationView({
  personName,
  personAvatar,
  personColor,
  messages,
  onSendMessage
}: ConversationViewProps) {
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (!newMessage.trim()) return;
    onSendMessage(newMessage);
    setNewMessage('');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-[#DADCE0]">
      <div className="flex items-center gap-3 p-4 border-b border-[#DADCE0]">
        <Avatar>
          <AvatarFallback style={{ backgroundColor: personColor }} className="text-white">
            {personAvatar}
          </AvatarFallback>
        </Avatar>
        <h3 className="text-sm font-medium text-[#202124]">{personName}</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isCurrentUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs ${message.isCurrentUser ? 'items-end' : 'items-start'}`}>
              <div className="text-xs text-[#5F6368] mb-1 px-3">
                {message.senderName} • {message.timestamp}
              </div>
              <div
                data-testid={`message-${message.isCurrentUser ? 'current-user' : 'other-user'}`}
                className={`px-4 py-2 rounded-2xl ${
                  message.isCurrentUser
                    ? 'bg-[#1967D2] text-white rounded-tr-none'
                    : 'bg-[#E8F0FE] text-[#202124] rounded-tl-none'
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#DADCE0] p-4 flex gap-2">
        <Input
          data-testid="input-conversation-message"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Digite sua mensagem..."
          className="flex-1"
        />
        <Button
          data-testid="button-conversation-send"
          onClick={handleSend}
          size="icon"
          className="bg-[#1967D2] hover:bg-[#1557B0]"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
