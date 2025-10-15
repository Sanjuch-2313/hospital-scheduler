import { Appointment } from '@/types';
import { mockAppointments } from '@/data/mockData';
import { startOfDay, endOfDay, addDays, isWithinInterval, parseISO } from 'date-fns';

// Daily appointments
export function getAppointmentsByDoctorAndDate(doctorId: string | null, date: Date): Appointment[] {
  if (!doctorId) return [];
  const dayStart = startOfDay(date);
  const dayEnd = endOfDay(date);

  return mockAppointments.filter((apt) =>
    apt.doctorId === doctorId &&
    isWithinInterval(parseISO(apt.startTime), { start: dayStart, end: dayEnd })
  );
}

// Weekly appointments
export function getAppointmentsByDoctorAndWeek(doctorId: string | null, startDate: Date): Appointment[] {
  if (!doctorId) return [];
  const weekStart = startOfDay(startDate);
  const weekEnd = endOfDay(addDays(weekStart, 6));

  return mockAppointments.filter((apt) =>
    apt.doctorId === doctorId &&
    isWithinInterval(parseISO(apt.startTime), { start: weekStart, end: weekEnd })
  );
}
