import AppointmentCard from './ui/AppointmentCard';
import { Appointment } from '@/types';
import { getTimeSlots } from '@/domain/TimeSlot';
import { format, parseISO } from 'date-fns';

type Props = {
  appointments: Appointment[];
};

export default function TimelineGrid({ appointments }: Props) {
  // Generate 30-min slots from 08:00 to 18:00
  const slots = getTimeSlots('08:00', '18:00', 30); // returns array of strings like "08:00", "08:30"

  return (
    <div className="grid grid-cols-1 gap-2">
      {slots.map((slot) => {
        // Filter appointments whose startTime matches this slot
        const slotAppointments = appointments.filter((a) => {
          const timeStr = format(parseISO(a.startTime), 'HH:mm');
          return timeStr === slot;
        });

        return (
          <div key={slot} className="border p-2 rounded">
            <div className="text-xs text-gray-500">{slot}</div>
            <div className="space-y-1">
              {slotAppointments.map((appt) => (
                <AppointmentCard key={appt.id} appointment={appt} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
