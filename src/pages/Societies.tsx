import { SocietyCard } from '../components/SocietyCard';

const societies = [
  {
    name: 'Tech Club',
    description: 'Coding workshops, hackathons, and tech talks for aspiring developers.',
    members: 320,
    category: 'Technical',
    color: 'cyan' as const,
  },
  {
    name: 'Drama Society',
    description: 'Theatre productions, acting workshops, and cultural performances.',
    members: 180,
    category: 'Cultural',
    color: 'purple' as const,
  },
  {
    name: 'Photography Club',
    description: 'Photo walks, editing sessions, and exhibition opportunities.',
    members: 95,
    category: 'Creative',
    color: 'cyan' as const,
  },
  {
    name: 'Sports Council',
    description: 'Football, cricket, badminton and inter-college tournaments.',
    members: 450,
    category: 'Sports',
    color: 'purple' as const,
  },
  {
    name: 'Music Society',
    description: 'Bands, open mics, and music production workshops.',
    members: 210,
    category: 'Cultural',
    color: 'cyan' as const,
  },
  {
    name: 'Literary Club',
    description: 'Debates, creative writing, and book discussions.',
    members: 120,
    category: 'Academic',
    color: 'purple' as const,
  },
];

export function Societies() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Societies
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Browse and join college societies.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {societies.map((society) => (
          <SocietyCard
            key={society.name}
            name={society.name}
            description={society.description}
            members={society.members}
            category={society.category}
            color={society.color}
          />
        ))}
      </div>
    </div>
  );
}
