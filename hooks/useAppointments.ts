'use client';
import { useState, useEffect } from 'react';
import { Appointment } from '@/types';
import { AppointmentService } from '@/services/appointmentService';
import { startOfWeek } from 'date-fns';

export function useAppointments(doctorId: string | null, date: Date) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [weekRange, setWeekRange] = useState<{ start: Date; end: Date }>({
    start: startOfWeek(date, { weekStartsOn: 1 }),
    end: startOfWeek(date, { weekStartsOn: 1 }),
  });

  useEffect(() => {
    setLoading(true);
    try {
      if (!doctorId) {
        setAppointments([]);
      } else {
        const daily = AppointmentService.getAppointmentsByDoctorAndDate(doctorId, date);
        setAppointments(daily);

        const weekStart = startOfWeek(date, { weekStartsOn: 1 });
        setWeekRange({ start: weekStart, end: new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000) });
      }
      setError(null);
    } catch (err) {
      setError('Failed to load appointments');
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }, [doctorId, date]);

  const fetchWeek = () => {
    if (!doctorId) return [];
    return AppointmentService.getAppointmentsByDoctorAndWeek(doctorId, date);
  };

  return { appointments, loading, error, weekRange, fetchWeek };
}
