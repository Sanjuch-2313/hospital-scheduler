import { Appointment } from '@/types';
import { differenceInMinutes } from 'date-fns';

const typeColors: Record<Appointment['type'], string> = {
  checkup: 'bg-[#3b82f6] border-[#2563eb]',
  consultation: 'bg-[#10b981] border-[#059669]',
  'follow-up': 'bg-[#f59e0b] border-[#d97706]',
  procedure: 'bg-[#8b5cf6] border-[#7c3aed]',
};

export default function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const style = typeColors[appointment.type] || 'bg-gray-400 border-gray-500';

  // Calculate duration
  const start = new Date(appointment.startTime);
  const end = new Date(appointment.endTime);
  const duration = differenceInMinutes(end, start);

  return (
    <div className={`text-xs text-white px-2 py-1 rounded border ${style}`}>
      {appointment.patientName} — {appointment.type} ({duration} min)
    </div>
  );
}
