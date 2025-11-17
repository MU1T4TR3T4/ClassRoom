import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

interface StudentItemProps {
  id: string;
  name: string;
  avatar: string;
  color: string;
  isTeacher?: boolean;
  onStartChat?: () => void;
}

export default function StudentItem({ id, name, avatar, color, isTeacher, onStartChat }: StudentItemProps) {
  return (
    <div
      data-testid={`student-${id}`}
      className="flex items-center justify-between gap-3 p-3 hover:bg-[#F1F3F4] rounded-lg transition-colors"
    >
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback style={{ backgroundColor: color }} className="text-white">
            {avatar}
          </AvatarFallback>
        </Avatar>
        <span className="text-sm text-[#202124]" data-testid={`text-student-name-${id}`}>
          {name}
        </span>
      </div>
      {onStartChat && (
        <Button
          data-testid={`button-chat-${id}`}
          variant="ghost"
          size="sm"
          onClick={onStartChat}
          className="text-[#1967D2]"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Conversar
        </Button>
      )}
    </div>
  );
}
