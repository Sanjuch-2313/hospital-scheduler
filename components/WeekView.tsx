import React, { useMemo } from 'react';
import { Appointment } from '@/types';
import {
  format,
  addDays,
  setHours,
  setMinutes,
  addMinutes,
  differenceInMinutes,
  isSameDay,
} from 'date-fns';

type Props = {
  startDate: Date; // Typically the start of the week (Monday)
  appointments: Appointment[];
};

const COLORS: Record<string, string> = {
  checkup: 'bg-blue-500',
  consultation: 'bg-green-500',
  'follow-up': 'bg-orange-400',
  procedure: 'bg-purple-500',
};

export default function WeekView({ startDate, appointments }: Props) {
  // 7 days (Mon to Sun)
  const days = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => addDays(startDate, i));
  }, [startDate]);

  // Time slots from 8AM to 6PM (30-min intervals)
  const slots = useMemo(() => {
    const arr: Date[] = [];
    const start = setHours(setMinutes(new Date(startDate), 0), 8);
    for (let i = 0; i < 10 * 2; i++) {
      arr.push(addMinutes(start, i * 30));
    }
    return arr;
  }, [startDate]);

  return (
    <div className="w-full flex overflow-x-auto">
      {/* Time Labels Column */}
      <div className="w-20 flex-shrink-0">
        {slots.map((s) => (
          <div
            key={s.toISOString()}
            className="h-12 border-b text-xs text-right pr-2 text-gray-500"
          >
            {format(s, 'h:mm a')}
          </div>
        ))}
      </div>

      {/* Week Columns */}
      <div className="flex-1 grid grid-cols-7 border-l">
        {days.map((day) => (
          <div key={day.toISOString()} className="relative border-r">
            {/* Day Header */}
            <div className="text-center font-semibold py-2 border-b bg-gray-100">
              {format(day, 'EEE dd')}
            </div>

            {/* Time Grid */}
            {slots.map((s) => (
              <div key={s.toISOString()} className="h-12 border-b"></div>
            ))}

            {/* Appointments for this day */}
            {appointments
              .filter((apt) => isSameDay(new Date(apt.startTime), day))
              .map((apt) => {
                const start = new Date(apt.startTime);
                const end = new Date(apt.endTime);
                const topMinutes = differenceInMinutes(
                  start,
                  setHours(setMinutes(new Date(day), 0), 8)
                );
                const heightMinutes = differenceInMinutes(end, start);
                const top = (topMinutes / 30) * 48;
                const height = (heightMinutes / 30) * 48;
                const cls = COLORS[apt.type] ?? 'bg-gray-400';

                return (
                  <div
                    key={apt.id}
                    className={`absolute left-1 right-1 rounded p-1 text-white text-xs ${cls} shadow-sm`}
                    style={{ top, height }}
                    title={`${apt.patientName} — ${apt.type} (${format(
                      start,
                      'h:mm a'
                    )}-${format(end, 'h:mm a')})`}
                  >
                    <div className="font-semibold truncate">{apt.patientName}</div>
                    <div className="opacity-90">{apt.type}</div>
                  </div>
                );
              })}
          </div>
        ))}
      </div>
    </div>
  );
}
