import type { TeamMember } from '../types';

export const team: TeamMember[] = [
  {
    id: 'member-1',
    name: 'Dennis Balmes',
    role: 'Founder & Project Manager',
    bio: 'Full-stack engineer with 10+ years building products for startups and enterprises. Obsessed with clean architecture and fast load times.',
    avatar: 'https://i.pravatar.cc/400?img=12',
    socials: {
      linkedin: 'https://linkedin.com/in/placeholder',
      github: 'https://github.com/placeholder',
      twitter: 'https://twitter.com/placeholder',
    },
  },
  {
    id: 'member-2',
    name: 'Julyza Peña',
    role: 'Co-Founder & Software Engineer',
    bio: 'Designs interfaces that feel obvious. Previously led design systems at a Series B fintech.',
    avatar: 'https://i.pravatar.cc/400?img=47',
    socials: {
      linkedin: 'https://linkedin.com/in/placeholder',
      twitter: 'https://twitter.com/placeholder',
    },
  },
];
