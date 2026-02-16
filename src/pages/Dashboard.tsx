import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { Users, Calendar, TrendingUp, Activity } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const stats = [
  { title: 'Total Societies', value: 24, icon: Users, trend: 12, accent: 'cyan' as const },
  { title: 'Active Events', value: 8, icon: Calendar, trend: -5, accent: 'purple' as const },
  { title: 'Members', value: 1240, icon: TrendingUp, trend: 18, accent: 'cyan' as const },
];

const lineData = [
  { name: 'Mon', events: 4, registrations: 120 },
  { name: 'Tue', events: 2, registrations: 80 },
  { name: 'Wed', events: 6, registrations: 200 },
  { name: 'Thu', events: 3, registrations: 95 },
  { name: 'Fri', events: 8, registrations: 280 },
  { name: 'Sat', events: 5, registrations: 150 },
  { name: 'Sun', events: 2, registrations: 60 },
];

const pieData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 28, color: '#a855f7' },
  { name: 'Sports', value: 22, color: '#22c55e' },
  { name: 'Other', value: 15, color: '#f59e0b' },
];

const recentActivity = [
  { action: 'New member joined', society: 'Tech Club', time: '2m ago' },
  { action: 'Event created', society: 'Drama Society', time: '15m ago' },
  { action: 'Registration closed', society: 'Hackathon 2025', time: '1h ago' },
  { action: 'Society updated', society: 'Photography Club', time: '2h ago' },
];

const upcomingEvents = [
  { title: 'Code Workshop', date: 'Feb 18', society: 'Tech Club' },
  { title: 'Drama Auditions', date: 'Feb 20', society: 'Drama Society' },
  { title: 'Football Match', date: 'Feb 22', society: 'Sports' },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Welcome back! Here’s what’s happening.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            accent={stat.accent}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6" hover={false}>
          <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-4">
            Activity & Registrations
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-white/10 dark:stroke-white/5"
                />
                <XAxis
                  dataKey="name"
                  className="text-xs fill-slate-500 dark:fill-slate-400"
                />
                <YAxis className="text-xs fill-slate-500 dark:fill-slate-400" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(12px)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="#00f5ff"
                  strokeWidth={2}
                  dot={{ fill: '#00f5ff' }}
                />
                <Line
                  type="monotone"
                  dataKey="registrations"
                  stroke="#a855f7"
                  strokeWidth={2}
                  dot={{ fill: '#a855f7' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6" hover={false}>
          <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-4">
            Societies by Category
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name} ${value}%`}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(12px)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6" hover={false}>
          <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-neon-cyan" />
            Recent Activity
          </h2>
          <ul className="space-y-3">
            {recentActivity.map((item, i) => (
              <li
                key={i}
                className="flex items-center justify-between py-2 px-3 rounded-2xl bg-white/5 dark:bg-black/5"
              >
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200 text-sm">
                    {item.action}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.society}
                  </p>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="p-6" hover={false}>
          <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-neon-purple" />
            Upcoming Events
          </h2>
          <ul className="space-y-3">
            {upcomingEvents.map((event, i) => (
              <li
                key={i}
                className="flex items-center justify-between py-3 px-4 rounded-2xl bg-white/5 dark:bg-black/5 hover:bg-white/10 dark:hover:bg-black/10 transition-colors"
              >
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">
                    {event.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {event.society}
                  </p>
                </div>
                <span className="text-sm font-medium text-neon-cyan">
                  {event.date}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
