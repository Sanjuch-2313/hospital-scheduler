import { Doctor, Appointment } from '@/types';

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    specialty: 'Cardiology',
    workingHours: { start: '08:00', end: '18:00' },
  },
  {
    id: '2',
    name: 'Dr. Michael Rodriguez',
    specialty: 'Pediatrics',
    workingHours: { start: '08:00', end: '18:00' },
  },
  {
    id: '3',
    name: 'Dr. Emily Johnson',
    specialty: 'General Practice',
    workingHours: { start: '08:00', end: '18:00' },
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'John Doe',
    doctorId: '1',
    doctorName: 'Dr. Sarah Chen',
    type: 'checkup',
    startTime: '2025-10-15T08:30:00',
    endTime: '2025-10-15T09:00:00',
  },
  {
    id: '2',
    patientName: 'Jane Smith',
    doctorId: '1',
    doctorName: 'Dr. Sarah Chen',
    type: 'consultation',
    startTime: '2025-10-15T10:00:00',
    endTime: '2025-10-15T11:00:00',
  },
  {
    id: '3',
    patientName: 'Alice',
    doctorId: '2',
    doctorName: 'Dr. Michael Rodriguez',
    type: 'follow-up',
    startTime: '2025-10-16T09:00:00',
    endTime: '2025-10-16T09:30:00',
  },
  {
    id: '4',
    patientName: 'Bob',
    doctorId: '3',
    doctorName: 'Dr. Emily Johnson',
    type: 'procedure',
    startTime: '2025-10-17T11:00:00',
    endTime: '2025-10-17T12:00:00',
  },
];
