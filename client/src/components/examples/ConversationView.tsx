import ConversationView from '../ConversationView';

export default function ConversationViewExample() {
  const mockMessages = [
    {
      id: '1',
      senderId: 'teacher',
      senderName: 'Prof. Demo',
      text: 'Olá! Como posso ajudar?',
      timestamp: '14:00',
      isCurrentUser: false
    },
    {
      id: '2',
      senderId: 'me',
      senderName: 'Você',
      text: 'Tenho uma dúvida sobre a atividade',
      timestamp: '14:05',
      isCurrentUser: true
    }
  ];

  return (
    <div className="p-6 bg-[#F1F3F4] h-screen">
      <ConversationView
        personName="Prof. Demo"
        personAvatar="P"
        personColor="#1967D2"
        messages={mockMessages}
        onSendMessage={(text) => console.log('Sent:', text)}
      />
    </div>
  );
}
