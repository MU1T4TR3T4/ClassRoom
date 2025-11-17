import ActivityCard from '../ActivityCard';

export default function ActivityCardExample() {
  return (
    <div className="p-6 bg-[#F1F3F4] space-y-4">
      <ActivityCard
        id="1"
        title="Quiz Inicial"
        dueDate="22:30"
        status="graded"
        grade={8.5}
        maxGrade={10}
        postedDate="3 de nov."
      />
      <ActivityCard
        id="2"
        title="Trabalho G2 Final"
        dueDate="24 de..."
        status="pending"
        maxGrade={10}
        postedDate="27 de out."
      />
    </div>
  );
}
