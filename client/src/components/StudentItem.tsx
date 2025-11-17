import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface StudentItemProps {
  id: string;
  name: string;
  avatar: string;
  color: string;
  isTeacher?: boolean;
}

export default function StudentItem({ id, name, avatar, color, isTeacher }: StudentItemProps) {
  return (
    <div
      data-testid={`student-${id}`}
      className="flex items-center gap-3 p-3 hover:bg-[#F1F3F4] rounded-lg transition-colors"
    >
      <Avatar>
        <AvatarFallback style={{ backgroundColor: color }} className="text-white">
          {avatar}
        </AvatarFallback>
      </Avatar>
      <span className="text-sm text-[#202124]" data-testid={`text-student-name-${id}`}>
        {name}
      </span>
    </div>
  );
}
