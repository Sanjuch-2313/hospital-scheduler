import { Appointment } from '@/types';
import { mockAppointments } from '@/data/mockData';
import { startOfDay, endOfDay, addDays, isWithinInterval, parseISO } from 'date-fns';

export class AppointmentService {
  static getAppointmentsByDoctorAndDate(
    doctorId: string | null,
    date: Date
  ): Appointment[] {
    if (!doctorId) return [];
    const dayStart = startOfDay(date);
    const dayEnd = endOfDay(date);

    return mockAppointments.filter((apt) => {
      return (
        apt.doctorId === doctorId &&
        isWithinInterval(parseISO(`${apt.startTime}`), { start: dayStart, end: dayEnd })
      );
    });
  }

  static getAppointmentsByDoctorAndWeek(
    doctorId: string | null,
    startDate: Date
  ): Appointment[] {
    if (!doctorId) return [];
    const weekStart = startOfDay(startDate);
    const weekEnd = endOfDay(addDays(weekStart, 6));

    return mockAppointments.filter((apt) => {
      return (
        apt.doctorId === doctorId &&
        isWithinInterval(parseISO(`${apt.startTime}`), { start: weekStart, end: weekEnd })
      );
    });
  }
}
