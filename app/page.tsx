import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Hospital Appointment Scheduler</h1>
        <p className="text-gray-600">
          Welcome to the scheduling system. View and manage doctor appointments.
        </p>
        <Link
          href="/schedule"
          className="block bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Go to Schedule
        </Link>
      </div>
    </main>
  );
}
