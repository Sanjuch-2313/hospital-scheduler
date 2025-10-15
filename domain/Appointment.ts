import { AppointmentType } from '@/types';
import { differenceInMinutes } from 'date-fns';

export class Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  type: AppointmentType;
  startTime: Date;
  endTime: Date;

  constructor(data: {
    id: string;
    doctorId: string;
    doctorName: string;
    patientName: string;
    type: AppointmentType;
    startTime: string | Date;
    endTime: string | Date;
  }) {
    this.id = data.id;
    this.doctorId = data.doctorId;
    this.doctorName = data.doctorName;
    this.patientName = data.patientName;
    this.type = data.type;
    this.startTime = typeof data.startTime === 'string' ? new Date(data.startTime) : data.startTime;
    this.endTime = typeof data.endTime === 'string' ? new Date(data.endTime) : data.endTime;
  }

  // Duration in minutes
  getDuration(): number {
    return differenceInMinutes(this.endTime, this.startTime);
  }

  // Check if this appointment overlaps with another
  overlaps(other: Appointment): boolean {
    return this.startTime < other.endTime && this.endTime > other.startTime;
  }

  // Optional: format for display
  getDisplayString(): string {
    return `${this.patientName} — ${this.type} (${this.getDuration()} min)`;
  }
}
