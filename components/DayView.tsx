import React, { useMemo } from 'react';
import { Appointment } from '@/types';
import { format, setHours, setMinutes, addMinutes, differenceInMinutes } from 'date-fns';

type Props = {
  date: Date;
  appointments: Appointment[];
};

const COLORS: Record<string, string> = {
  checkup: 'bg-blue-500',
  consultation: 'bg-green-500',
  'follow-up': 'bg-orange-400',
  procedure: 'bg-purple-500',
};

export default function DayView({ date, appointments }: Props) {
  // Generate 30-minute time slots from 8 AM to 6 PM (10 hours)
  const slots = useMemo(() => {
    const arr: Date[] = [];
    const start = setHours(setMinutes(new Date(date), 0), 8);
    for (let i = 0; i < 10 * 2; i++) {
      arr.push(addMinutes(start, i * 30));
    }
    return arr;
  }, [date]);

  return (
    <div className="w-full flex">
      {/* Time labels (left side) */}
      <div className="w-24">
        {slots.map((s) => (
          <div
            key={s.toISOString()}
            className="h-12 border-b text-xs text-right pr-2 text-gray-500"
          >
            {format(s, 'h:mm a')}
          </div>
        ))}
      </div>

      {/* Time grid and appointments */}
      <div className="flex-1 border-l relative bg-gray-50">
        {/* Time grid lines */}
        {slots.map((s) => (
          <div key={s.toISOString()} className="h-12 border-b"></div>
        ))}

        {/* Appointment blocks */}
        {appointments.map((apt) => {
          const start = new Date(apt.startTime);
          const end = new Date(apt.endTime);

          // Calculate vertical position and height
          const topMinutes = differenceInMinutes(
            start,
            setHours(setMinutes(new Date(date), 0), 8)
          );
          const heightMinutes = differenceInMinutes(end, start);
          const top = (topMinutes / 30) * 48; // 48px per 30 min
          const height = (heightMinutes / 30) * 48;
          const cls = COLORS[apt.type] ?? 'bg-gray-400';

          return (
            <div
              key={apt.id}
              className={`absolute left-2 right-2 rounded p-2 text-white ${cls} shadow-sm`}
              style={{ top, height }}
              title={`${apt.patientName} — ${apt.type} (${format(
                start,
                'h:mm a'
              )} - ${format(end, 'h:mm a')})`}
            >
              <div className="text-sm font-semibold">{apt.patientName}</div>
              <div className="text-xs">
                {apt.type} • {heightMinutes} min
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
