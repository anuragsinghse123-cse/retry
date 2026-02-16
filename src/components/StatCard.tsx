import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { GlassCard } from './GlassCard';
import clsx from 'clsx';

interface StatCardProps {
  title: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
  trend?: number;
  accent?: 'cyan' | 'purple';
}

export function StatCard({
  title,
  value,
  suffix = '',
  icon: Icon,
  trend,
  accent = 'cyan',
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const spring = useSpring(0, { stiffness: 50, damping: 25 });

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsub = spring.on('change', (v) => setDisplayValue(Math.round(v)));
    return () => unsub();
  }, [spring]);

  return (
    <GlassCard className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            <motion.span>{displayValue}</motion.span>
            {suffix}
          </p>
          {trend !== undefined && (
            <p
              className={clsx(
                'mt-1 text-sm font-medium',
                trend >= 0 ? 'text-emerald-500' : 'text-red-500'
              )}
            >
              {trend >= 0 ? '+' : ''}{trend}% from last month
            </p>
          )}
        </div>
        <div
          className={clsx(
            'p-3 rounded-3xl',
            accent === 'cyan'
              ? 'bg-neon-cyan/20 text-neon-cyan'
              : 'bg-neon-purple/20 text-neon-purple'
          )}
        >
          <Icon className="w-6 h-6" strokeWidth={2} />
        </div>
      </div>
    </GlassCard>
  );
}
