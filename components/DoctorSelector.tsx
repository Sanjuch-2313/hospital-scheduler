'use client';
import React from 'react';
import { doctors } from '@/data/mockData';

type Props = {
  selectedDoctor: string | null;
  onChange: (id: string) => void;
};

export default function DoctorSelector({ selectedDoctor, onChange }: Props) {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-semibold text-gray-700">Select Doctor:</label>
      <select
        className="border rounded px-3 py-2 w-full max-w-xs"
        value={selectedDoctor || ''}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          -- Choose a doctor --
        </option>
        {doctors.map((doc) => (
          <option key={doc.id} value={doc.id}>
            {doc.name} — {doc.specialty}
          </option>
        ))}
      </select>
    </div>
  );
}
