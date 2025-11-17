interface ClassHeaderProps {
  name: string;
  schedule: string;
  color: string;
}

export default function ClassHeader({ name, schedule, color }: ClassHeaderProps) {
  return (
    <div 
      className="h-40 relative flex flex-col justify-end p-6"
      style={{ 
        background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`
      }}
    >
      <h1 className="text-white text-3xl font-normal mb-1" data-testid="text-class-name">
        {name}
      </h1>
      <p className="text-white/90 text-sm" data-testid="text-class-schedule">
        {schedule}
      </p>
    </div>
  );
}
