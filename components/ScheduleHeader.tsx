import { Doctor } from '@/types';

export default function ScheduleHeader({
  doctors,
  selected,
  onSelect,
  view,
  toggleView,
}: {
  doctors: Doctor[];
  selected: string;
  onSelect: (id: string) => void;
  view: 'day' | 'week';
  toggleView: () => void;
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        className="border px-3 py-2 rounded"
      >
        <option value="">All Doctors</option>
        {doctors.map((doc) => (
          <option key={doc.id} value={doc.id}>
            {doc.name} — {doc.specialty}
          </option>
        ))}
      </select>
      <button onClick={toggleView} className="bg-blue-600 text-white px-4 py-2 rounded">
        Switch to {view === 'day' ? 'Week' : 'Day'} View
      </button>
    </div>
  );
}
