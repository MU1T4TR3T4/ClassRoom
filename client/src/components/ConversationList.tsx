import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Conversation {
  id: string;
  personId: string;
  personName: string;
  personAvatar: string;
  personColor: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

interface ConversationListProps {
  conversations: Conversation[];
  onSelectConversation: (conversationId: string) => void;
  selectedConversationId?: string;
}

export default function ConversationList({
  conversations,
  onSelectConversation,
  selectedConversationId
}: ConversationListProps) {
  if (conversations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-[#5F6368] text-sm">
          Nenhuma conversa ainda. Inicie uma conversa na aba "Pessoas".
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {conversations.map((conversation) => (
        <button
          key={conversation.id}
          data-testid={`conversation-${conversation.id}`}
          onClick={() => onSelectConversation(conversation.id)}
          className={`w-full flex items-start gap-3 p-4 rounded-lg transition-colors hover:bg-[#F1F3F4] text-left ${
            selectedConversationId === conversation.id ? 'bg-[#E8F0FE]' : 'bg-white'
          }`}
        >
          <Avatar>
            <AvatarFallback
              style={{ backgroundColor: conversation.personColor }}
              className="text-white"
            >
              {conversation.personAvatar}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm font-medium text-[#202124] truncate">
                {conversation.personName}
              </h3>
              <span className="text-xs text-[#5F6368]">
                {conversation.lastMessageTime}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#5F6368] truncate">
                {conversation.lastMessage}
              </p>
              {conversation.unreadCount > 0 && (
                <span className="bg-[#1967D2] text-white text-xs rounded-full px-2 py-0.5 ml-2">
                  {conversation.unreadCount}
                </span>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
