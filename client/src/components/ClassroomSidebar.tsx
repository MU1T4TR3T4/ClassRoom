import { Home, Calendar, BookOpen, CheckSquare, Archive, Settings } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function ClassroomSidebar() {
  const [location] = useLocation();

  const menuItems = [
    { icon: Home, label: 'Início', path: '/' },
    { icon: Calendar, label: 'Agenda', path: '/agenda' },
    { icon: BookOpen, label: 'Minhas inscrições', path: '/inscricoes', expandable: true },
    { icon: CheckSquare, label: 'Pendentes', path: '/pendentes' },
    { icon: Archive, label: 'Turmas arquivadas', path: '/arquivadas' },
    { icon: Settings, label: 'Configurações', path: '/configuracoes' }
  ];

  return (
    <aside className="w-60 bg-white border-r border-[#DADCE0] h-screen fixed left-0 top-16 overflow-y-auto">
      <nav className="py-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <div key={item.path}>
              <Link href={item.path}>
                <a
                  data-testid={`link-${item.label.toLowerCase().replace(/\s/g, '-')}`}
                  className={`flex items-center gap-3 px-6 py-3 text-sm hover-elevate transition-colors ${
                    isActive 
                      ? 'bg-[#E8F0FE] text-[#1967D2] border-r-4 border-[#1967D2]' 
                      : 'text-[#5F6368]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </a>
              </Link>
              {item.expandable && isActive && (
                <div className="ml-6 mt-1">
                  <Link href="/class/matematica-basica">
                    <a
                      data-testid="link-matematica-basica"
                      className="flex items-center gap-3 px-6 py-2 text-sm text-[#202124] hover-elevate rounded-r-full"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#1967D2] flex items-center justify-center text-white text-xs font-medium">
                        M
                      </div>
                      <span>Matemática Básica</span>
                    </a>
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
