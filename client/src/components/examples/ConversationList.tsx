import ConversationList from '../ConversationList';

export default function ConversationListExample() {
  const mockConversations = [
    {
      id: '1',
      personId: '1',
      personName: 'Prof. Demo',
      personAvatar: 'P',
      personColor: '#1967D2',
      lastMessage: 'Boa tarde! Como posso ajudar?',
      lastMessageTime: '14:30',
      unreadCount: 2
    },
    {
      id: '2',
      personId: '2',
      personName: 'Maria Clara',
      personAvatar: 'M',
      personColor: '#E91E63',
      lastMessage: 'Você viu a atividade?',
      lastMessageTime: '13:15',
      unreadCount: 0
    }
  ];

  return (
    <div className="p-6 bg-[#F1F3F4]">
      <ConversationList
        conversations={mockConversations}
        onSelectConversation={(id) => console.log('Selected:', id)}
      />
    </div>
  );
}
