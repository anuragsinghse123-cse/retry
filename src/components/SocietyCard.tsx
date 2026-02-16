import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Users as UsersIcon } from 'lucide-react';
import clsx from 'clsx';

interface SocietyCardProps {
  name: string;
  description: string;
  members: number;
  category: string;
  color?: 'cyan' | 'purple';
}

export function SocietyCard({
  name,
  description,
  members,
  category,
  color = 'cyan',
}: SocietyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={clsx(
        'rounded-3xl backdrop-blur-xl border cursor-pointer overflow-hidden',
        'bg-white/10 dark:bg-black/10 border-white/20 dark:border-white/10',
        'hover:shadow-glow transition-shadow duration-300',
        color === 'cyan' && 'hover:border-neon-cyan/40',
        color === 'purple' && 'hover:border-neon-purple/40'
      )}
      style={{
        perspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.03, y: -8 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="p-6"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className={clsx(
            'w-12 h-12 rounded-2xl flex items-center justify-center mb-4',
            color === 'cyan' ? 'bg-neon-cyan/20' : 'bg-neon-purple/20'
          )}
        >
          <UsersIcon
            className={color === 'cyan' ? 'w-6 h-6 text-neon-cyan' : 'w-6 h-6 text-neon-purple'}
            strokeWidth={2}
          />
        </div>
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">
          {name}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium px-2 py-1 rounded-xl bg-white/20 dark:bg-black/20 text-slate-600 dark:text-slate-400">
            {category}
          </span>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {members} members
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
