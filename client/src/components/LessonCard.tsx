import { FileText, File, Video } from 'lucide-react';

interface LessonCardProps {
  id: string;
  title: string;
  description: string;
  type: 'text' | 'pdf' | 'video';
  onClick: () => void;
}

export default function LessonCard({ id, title, description, type, onClick }: LessonCardProps) {
  const iconMap = {
    text: FileText,
    pdf: File,
    video: Video
  };

  const Icon = iconMap[type];

  return (
    <button
      data-testid={`card-lesson-${id}`}
      onClick={onClick}
      className="w-full bg-white border border-[#DADCE0] rounded-lg p-4 hover:shadow-md transition-shadow text-left"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-[#E8F0FE] rounded-full flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-[#1967D2]" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-[#202124] text-sm font-medium mb-1" data-testid={`text-lesson-title-${id}`}>
            {title}
          </h3>
          <p className="text-[#5F6368] text-xs" data-testid={`text-lesson-description-${id}`}>
            {description}
          </p>
        </div>
      </div>
    </button>
  );
}
