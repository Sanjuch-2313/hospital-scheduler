'use client';
import React, { useState } from 'react';
import { startOfWeek, format } from 'date-fns';
import DoctorSelector from './DoctorSelector';
import DayView from './DayView';
import WeekView from './WeekView';
import { useAppointments } from '@/hooks/useAppointments';

export default function ScheduleView() {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [view, setView] = useState<'day' | 'week'>('day');
  const [date, setDate] = useState<Date>(new Date());

  const { appointments, loading, error, weekRange, fetchWeek } = useAppointments(
    selectedDoctor,
    date
  );

  const handleDoctorChange = (id: string) => setSelectedDoctor(id);
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => setDate(new Date(e.target.value));
  const toggleView = () => setView(view === 'day' ? 'week' : 'day');

  const weekAppointments = fetchWeek(); // already uses selectedDoctor & date

  return (
    <div className="p-4">
      {/* Header controls */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
        <DoctorSelector selectedDoctor={selectedDoctor} onChange={handleDoctorChange} />

        <div className="flex items-center gap-2">
          <label className="text-gray-700 font-semibold">Select Date:</label>
          <input
            type="date"
            value={format(date, 'yyyy-MM-dd')}
            onChange={handleDateChange}
            className="border rounded px-2 py-1"
          />
        </div>

        <button
          onClick={toggleView}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          {view === 'day' ? 'Week View' : 'Day View'}
        </button>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="text-gray-500 text-center py-10">
          Loading appointments...
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="text-red-500 text-center py-10">
          {error}
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && selectedDoctor && appointments.length === 0 && view === 'day' && (
        <div className="text-gray-500 text-center py-10">
          No appointments for this day.
        </div>
      )}

      {!loading && !error && selectedDoctor && weekAppointments.length === 0 && view === 'week' && (
        <div className="text-gray-500 text-center py-10">
          No appointments for this week.
        </div>
      )}

      {/* Calendar */}
      {!loading && !error && selectedDoctor && (
        <div className="border rounded p-4 bg-white shadow overflow-x-auto">
          {view === 'day' ? (
            <DayView date={date} appointments={appointments} />
          ) : (
            <WeekView startDate={weekRange.start} appointments={weekAppointments} />
          )}
        </div>
      )}

      {/* Prompt to select doctor */}
      {!selectedDoctor && (
        <div className="text-gray-500 text-center py-10">
          Please select a doctor to view schedule.
        </div>
      )}
    </div>
  );
}
