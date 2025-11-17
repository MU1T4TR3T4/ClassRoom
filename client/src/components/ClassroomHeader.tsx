import { Menu, Search, AppWindow, User } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface ClassroomHeaderProps {
  onMenuClick?: () => void;
}

export default function ClassroomHeader({ onMenuClick }: ClassroomHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-[#DADCE0] fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <button
          data-testid="button-menu"
          onClick={onMenuClick}
          className="p-2 hover-elevate rounded-full"
        >
          <Menu className="w-6 h-6 text-[#5F6368]" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#0F9D58] rounded flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl text-[#5F6368] font-normal">Sala de Aula</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          data-testid="button-apps"
          className="p-2 hover-elevate rounded-full"
        >
          <AppWindow className="w-6 h-6 text-[#5F6368]" />
        </button>
        <Avatar data-testid="avatar-user">
          <AvatarFallback className="bg-[#1967D2] text-white">A</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

function BookOpen(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
