import { useState } from 'react';
import { useRoute } from 'wouter';
import ClassroomHeader from '@/components/ClassroomHeader';
import ClassroomSidebar from '@/components/ClassroomSidebar';
import ClassHeader from '@/components/ClassHeader';
import ActivityCard from '@/components/ActivityCard';
import LessonCard from '@/components/LessonCard';
import ChatMessage from '@/components/ChatMessage';
import StudentItem from '@/components/StudentItem';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Plus } from 'lucide-react';
import { classData, activities, lessons, chatMessages as initialMessages, students } from '@/data/classData';

export default function ClassPage() {
  const [, params] = useRoute('/class/:id');
  const [activeTab, setActiveTab] = useState('mural');
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [selectedLesson, setSelectedLesson] = useState<typeof lessons[0] | null>(null);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: String(messages.length + 1),
      author: 'Aluno',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      isTeacher: false
    };

    setMessages([...messages, message]);
    setNewMessage('');
    console.log('Message sent:', message);
  };

  return (
    <div className="min-h-screen bg-[#F1F3F4]">
      <ClassroomHeader />
      <ClassroomSidebar />
      
      <main className="ml-60 pt-16">
        <ClassHeader
          name={classData.name}
          schedule={classData.schedule}
          color={classData.color}
        />

        <div className="bg-white border-b border-[#DADCE0]">
          <div className="max-w-7xl mx-auto px-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-transparent border-0 h-auto p-0">
                <TabsTrigger
                  value="mural"
                  data-testid="tab-mural"
                  className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide"
                >
                  Mural
                </TabsTrigger>
                <TabsTrigger
                  value="atividades"
                  data-testid="tab-atividades"
                  className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide"
                >
                  Atividades
                </TabsTrigger>
                <TabsTrigger
                  value="aulas"
                  data-testid="tab-aulas"
                  className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide"
                >
                  Aulas
                </TabsTrigger>
                <TabsTrigger
                  value="pessoas"
                  data-testid="tab-pessoas"
                  className="data-[state=active]:border-b-4 data-[state=active]:border-[#1967D2] data-[state=active]:text-[#1967D2] rounded-none bg-transparent px-6 py-3 text-sm font-medium text-[#5F6368] uppercase tracking-wide"
                >
                  Pessoas
                </TabsTrigger>
              </TabsList>

              <TabsContent value="mural" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <div className="bg-white border border-[#DADCE0] rounded-lg p-6 mb-6">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 bg-[#1967D2] rounded-full flex items-center justify-center text-white font-medium">
                        P
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-[#202124]">{classData.teacher}</h3>
                        <p className="text-sm text-[#5F6368]">postou um novo material: Aula 14</p>
                        <p className="text-xs text-[#5F6368]">19:22</p>
                      </div>
                    </div>
                  </div>

                  {activities.slice(0, 2).map((activity) => (
                    <div key={activity.id} className="mb-4">
                      <ActivityCard {...activity} />
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="atividades" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <div className="mb-6">
                    <h2 className="text-lg font-medium text-[#202124] mb-2">G2</h2>
                    <div className="space-y-4">
                      {activities.map((activity) => (
                        <ActivityCard key={activity.id} {...activity} />
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="aulas" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <h2 className="text-lg font-medium text-[#202124] mb-4">Material das Aulas</h2>
                  <div className="space-y-4">
                    {lessons.map((lesson) => (
                      <LessonCard
                        key={lesson.id}
                        {...lesson}
                        onClick={() => setSelectedLesson(lesson)}
                      />
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="pessoas" className="mt-0">
                <div className="max-w-3xl mx-auto py-8">
                  <div className="mb-8">
                    <h2 className="text-lg font-medium text-[#1967D2] mb-4">Professores</h2>
                    <div className="space-y-2">
                      {students.slice(0, 2).map((student) => (
                        <StudentItem key={student.id} {...student} isTeacher />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-medium text-[#1967D2]">Colegas de turma</h2>
                      <span className="text-sm text-[#5F6368]">30 estudantes</span>
                    </div>
                    <div className="space-y-2">
                      {students.slice(2).map((student) => (
                        <StudentItem key={student.id} {...student} />
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div className="fixed bottom-6 right-6">
          <Button
            data-testid="button-chat"
            onClick={() => setActiveTab('chat')}
            className="rounded-full w-14 h-14 bg-[#1967D2] hover:bg-[#1557B0] shadow-lg"
            size="icon"
          >
            <Plus className="w-6 h-6" />
          </Button>
        </div>

        <Dialog open={activeTab === 'chat'} onOpenChange={(open) => !open && setActiveTab('mural')}>
          <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col" data-testid="dialog-chat">
            <DialogHeader>
              <DialogTitle>Chat da Turma</DialogTitle>
            </DialogHeader>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {messages.map((message) => (
                <ChatMessage key={message.id} {...message} />
              ))}
            </div>

            <div className="border-t pt-4 flex gap-2">
              <Input
                data-testid="input-message"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1"
              />
              <Button
                data-testid="button-send"
                onClick={handleSendMessage}
                size="icon"
                className="bg-[#1967D2] hover:bg-[#1557B0]"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={!!selectedLesson} onOpenChange={() => setSelectedLesson(null)}>
          <DialogContent className="max-w-2xl" data-testid="dialog-lesson">
            <DialogHeader>
              <DialogTitle>{selectedLesson?.title}</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-[#5F6368] mb-4">{selectedLesson?.description}</p>
              <div className="bg-[#F1F3F4] rounded-lg p-4">
                {selectedLesson?.type === 'pdf' ? (
                  <p className="text-sm text-[#202124]">📄 {selectedLesson.content}</p>
                ) : (
                  <p className="text-sm text-[#202124]">{selectedLesson?.content}</p>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
