import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'cleanup',
    title: 'Clean Up Australia',
    description:
      'An environmental campaign website for organizing community cleanups and encouraging donations.',
    image: '/projects/cleanup.png',
    techTags: ['Community', 'Campaign', 'Web'],
    liveUrl: 'https://www.cleanup.org.au/',
  },
  {
    id: 'calirocks',
    title: 'CaliRocks',
    description:
      'A communication-first field service platform for coordinating teams, jobs, and customer conversations.',
    image: '/projects/calirocks.png',
    techTags: ['Field Service', 'Communication', 'Platform'],
    liveUrl: 'https://calirocks.com/',
  },
  {
    id: 'henscha',
    title: 'Henscha Philippines',
    description:
      'A corporate website for a general contractor delivering construction and heavy equipment services.',
    image: '/projects/henscha.png',
    techTags: ['Corporate', 'Construction', 'Web'],
    liveUrl: 'https://www.henschaphils.com/',
  },
  {
    id: 'blockhub',
    title: 'BlockHub',
    description:
      'Your gateway to blockchain and AI education. Learn, participate, and build your career.',
    image: '/projects/blockhub.png',
    techTags: ['AI', 'Learning', 'Community'],
    liveUrl: 'https://blockhub.academy/',
    socials: {
      facebook: 'https://www.facebook.com/blockhub',
      x: 'https://x.com/blockhubacademy',
      youtube: 'https://www.youtube.com/@blockhubacademy',
    },
  },
  {
    id: 'juansinag',
    title: 'JuanSinag',
    description:
      'A payment monitoring system for managing billing, clients, collectors, and network operations.',
    image: '/projects/juansinag.png',
    techTags: ['PHP', 'MySQL', 'Dashboard'],
  },
];
