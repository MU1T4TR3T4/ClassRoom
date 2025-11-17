import { Link } from 'wouter';
import { MoreVertical, Folder } from 'lucide-react';

interface ClassCardProps {
  id: string;
  name: string;
  teacher: string;
  color: string;
}

export default function ClassCard({ id, name, teacher, color }: ClassCardProps) {
  return (
    <Link href={`/class/${id}`}>
      <a data-testid={`card-class-${id}`}>
        <div className="bg-white rounded-lg border border-[#DADCE0] overflow-hidden hover:shadow-md transition-shadow">
          <div 
            className="h-24 relative flex items-end p-4"
            style={{ backgroundColor: color }}
          >
            <h3 className="text-white text-xl font-medium">{name}</h3>
            <button
              data-testid={`button-options-${id}`}
              className="absolute top-2 right-2 p-2 hover-elevate rounded-full text-white"
              onClick={(e) => {
                e.preventDefault();
                console.log('Options clicked');
              }}
            >
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4">
            <p className="text-[#5F6368] text-sm mb-4">{teacher}</p>
            <div className="flex justify-end">
              <button
                data-testid={`button-folder-${id}`}
                className="p-2 hover-elevate rounded-full"
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Folder clicked');
                }}
              >
                <Folder className="w-5 h-5 text-[#5F6368]" />
              </button>
            </div>
          </div>
        </div>
      </a>
    </Link>
  );
}
