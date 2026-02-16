import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Bot } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import clsx from 'clsx';

export function AI() {
  const [query, setQuery] = useState('');
  const [messages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    {
      role: 'ai',
      text: "Hi! I'm your society assistant. Ask me for event recommendations, society suggestions, or tips to get involved.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          AI Recommendations
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Get personalized society and event suggestions.
        </p>
      </div>

      <GlassCard className="relative overflow-hidden p-8" hover={false}>
        {/* Sparkle animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-neon-cyan/60"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={`p-${i}`}
              className="absolute w-2 h-2 rounded-full bg-neon-purple/60"
              style={{
                right: `${10 + i * 20}%`,
                bottom: `${15 + (i % 2) * 30}%`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>

        <div className="relative flex items-start gap-4">
          <div className="p-3 rounded-3xl bg-neon-cyan/20 shrink-0">
            <Sparkles className="w-8 h-8 text-neon-cyan" strokeWidth={2} />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-xl text-slate-900 dark:text-white mb-2">
              Smart recommendations
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Tell me your interests (e.g. coding, music, sports) and I’ll suggest societies and events that match.
            </p>
          </div>
        </div>

        <div className="relative mt-6 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={clsx(
                'flex gap-3',
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {msg.role === 'ai' && (
                <div className="p-2 rounded-2xl bg-neon-purple/20 shrink-0">
                  <Bot className="w-4 h-4 text-neon-purple" />
                </div>
              )}
              <div
                className={clsx(
                  'max-w-[85%] px-4 py-3 rounded-3xl text-sm',
                  msg.role === 'user'
                    ? 'bg-neon-cyan/20 text-slate-800 dark:text-slate-200'
                    : 'bg-white/10 dark:bg-black/10 text-slate-700 dark:text-slate-300 border border-white/20 dark:border-white/10'
                )}
              >
                {msg.text}
              </div>
              {msg.role === 'user' && (
                <div className="p-2 rounded-2xl bg-neon-cyan/20 shrink-0">
                  <span className="text-xs font-bold text-neon-cyan">You</span>
                </div>
              )}
            </div>
          ))}

          <div className="flex gap-2 pt-2">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. I like coding and music..."
              className="flex-1 px-4 py-3 rounded-3xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 text-slate-800 dark:text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
            />
            <motion.button
              type="button"
              className="p-3 rounded-3xl bg-gradient-to-r from-neon-cyan to-neon-purple text-white hover:shadow-glow transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send className="w-5 h-5" strokeWidth={2} />
            </motion.button>
          </div>
        </div>
      </GlassCard>

      <FloatingChatbot />
    </div>
  );
}

function FloatingChatbot() {
  return (
    <motion.button
      type="button"
      aria-label="Open chat"
      className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-50 flex items-center justify-center"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="absolute inset-0 w-14 h-14 rounded-3xl bg-neon-cyan/40 animate-ping opacity-75" />
      <span className="absolute w-16 h-16 rounded-3xl border-2 border-neon-cyan/50 animate-pulse" />
      <span className="relative w-14 h-14 rounded-3xl bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow flex items-center justify-center">
        <Bot className="w-6 h-6" strokeWidth={2} />
      </span>
    </motion.button>
  );
}
