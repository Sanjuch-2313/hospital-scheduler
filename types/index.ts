// Define appointment categories
export type AppointmentType = 'checkup' | 'consultation' | 'follow-up' | 'procedure';

// Doctor type
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  workingHours: {
    start: string; // e.g., '08:00'
    end: string;   // e.g., '18:00'
  };
}

// Patient type (optional, not used directly in most UI)
export interface Patient {
  id: string;
  name: string;
}

// Appointment type
export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  type: AppointmentType;
  startTime: string; // ISO string: '2025-10-15T09:00:00'
  endTime: string;   // ISO string: '2025-10-15T09:30:00'
}
