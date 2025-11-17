import { FileText, MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ActivityCardProps {
  id: string;
  title: string;
  dueDate: string;
  status: 'graded' | 'pending' | 'missing';
  grade?: number;
  maxGrade: number;
  postedDate: string;
}

export default function ActivityCard({
  id,
  title,
  dueDate,
  status,
  grade,
  maxGrade,
  postedDate
}: ActivityCardProps) {
  const statusConfig = {
    graded: { color: '#0F9D58', text: 'Atribuído' },
    pending: { color: '#F9AB00', text: 'Atribuído' },
    missing: { color: '#D93025', text: 'Atrasado' }
  };

  const config = statusConfig[status];

  return (
    <div 
      data-testid={`card-activity-${id}`}
      className="bg-white border border-[#DADCE0] rounded-lg p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start gap-3">
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: config.color }}
        >
          <FileText className="w-5 h-5 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="text-[#202124] text-sm font-medium mb-1" data-testid={`text-activity-title-${id}`}>
                {title}
              </h3>
              <p className="text-[#5F6368] text-xs" data-testid={`text-activity-date-${id}`}>
                Data de entrega: {dueDate}
              </p>
            </div>
            <button
              data-testid={`button-activity-options-${id}`}
              className="p-1 hover-elevate rounded-full"
              onClick={() => console.log('Activity options clicked')}
            >
              <MoreVertical className="w-5 h-5 text-[#5F6368]" />
            </button>
          </div>
          
          {status === 'graded' && grade !== undefined && (
            <div className="mt-2">
              <Badge 
                data-testid={`badge-grade-${id}`}
                className="bg-[#0F9D58] text-white hover:bg-[#0F9D58]"
              >
                Nota: {grade} / {maxGrade}
              </Badge>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-[#DADCE0] flex justify-between items-center text-xs text-[#5F6368]">
        <span data-testid={`text-posted-${id}`}>Item postado: {postedDate}</span>
      </div>
    </div>
  );
}
