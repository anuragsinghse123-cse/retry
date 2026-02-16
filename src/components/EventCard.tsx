import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import clsx from 'clsx';

type EventStatus = 'upcoming' | 'live' | 'ended';

interface EventCardProps {
  title: string;
  date: string;
  venue: string;
  capacity: number;
  registered: number;
  status: EventStatus;
}

const statusConfig: Record<
  EventStatus,
  { label: string; className: string; pulse?: boolean }
> = {
  upcoming: {
    label: 'Upcoming',
    className: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30',
    pulse: false,
  },
  live: {
    label: 'Live',
    className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    pulse: true,
  },
  ended: {
    label: 'Ended',
    className: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
    pulse: false,
  },
};

export function EventCard({
  title,
  date,
  venue,
  capacity,
  registered,
  status,
}: EventCardProps) {
  const percent = Math.min(100, Math.round((registered / capacity) * 100));
  const config = statusConfig[status];

  return (
    <motion.div
      className={clsx(
        'rounded-3xl backdrop-blur-xl border overflow-hidden',
        'bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10',
        'hover:shadow-glow hover:border-neon-cyan/30 hover:-translate-y-2 transition-all duration-300'
      )}
      whileHover={{ scale: 1.02, y: -8 }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-4">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            {title}
          </h3>
          <span
            className={clsx(
              'text-xs font-semibold px-2 py-1 rounded-xl border shrink-0',
              config.className,
              config.pulse && 'animate-pulse'
            )}
          >
            {config.label}
          </span>
        </div>
        <div className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 shrink-0 text-neon-cyan" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0 text-neon-purple" />
            <span>{venue}</span>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            <span>Capacity</span>
            <span>
              {registered}/{capacity} ({percent}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/20 dark:bg-black/20 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
