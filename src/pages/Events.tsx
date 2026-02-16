import { EventCard } from '../components/EventCard';

const events = [
  {
    title: 'Code Workshop: React & TypeScript',
    date: 'Feb 18, 2025 · 2:00 PM',
    venue: 'CS Lab, Block A',
    capacity: 50,
    registered: 42,
    status: 'upcoming' as const,
  },
  {
    title: 'Drama Auditions',
    date: 'Feb 20, 2025 · 4:00 PM',
    venue: 'Auditorium',
    capacity: 100,
    registered: 100,
    status: 'ended' as const,
  },
  {
    title: 'Photography Exhibition',
    date: 'Feb 16, 2025 · 10:00 AM',
    venue: 'Gallery Hall',
    capacity: 80,
    registered: 65,
    status: 'live' as const,
  },
  {
    title: 'Football Finals',
    date: 'Feb 22, 2025 · 3:00 PM',
    venue: 'Main Ground',
    capacity: 200,
    registered: 180,
    status: 'upcoming' as const,
  },
  {
    title: 'Open Mic Night',
    date: 'Feb 19, 2025 · 6:00 PM',
    venue: 'Cafeteria',
    capacity: 60,
    registered: 60,
    status: 'ended' as const,
  },
  {
    title: 'Debate Competition',
    date: 'Feb 25, 2025 · 11:00 AM',
    venue: 'Seminar Hall',
    capacity: 120,
    registered: 88,
    status: 'upcoming' as const,
  },
];

export function Events() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Events
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Upcoming and past events from all societies.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard
            key={event.title}
            title={event.title}
            date={event.date}
            venue={event.venue}
            capacity={event.capacity}
            registered={event.registered}
            status={event.status}
          />
        ))}
      </div>
    </div>
  );
}
