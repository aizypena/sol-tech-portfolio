import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'fintrack',
    title: 'FinTrack Dashboard',
    description:
      'A real-time financial analytics dashboard for a fintech startup, handling 1M+ transactions/day.',
    image: '/projects/fintrack.jpg',
    techTags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'medibook',
    title: 'MediBook',
    description:
      'Healthcare booking platform connecting patients with specialists — mobile-first PWA.',
    image: '/projects/medibook.jpg',
    techTags: ['React Native', 'Firebase', 'Stripe'],
    liveUrl: '#',
  },
  {
    id: 'shopwise',
    title: 'ShopWise',
    description:
      'Headless e-commerce storefront with a custom CMS and sub-second page loads.',
    image: '/projects/shopwise.jpg',
    techTags: ['Next.js', 'Tailwind', 'Sanity'],
    liveUrl: '#',
  },
  {
    id: 'teamhub',
    title: 'TeamHub',
    description:
      'Internal collaboration tool for distributed teams, with real-time chat and file sharing.',
    image: '/projects/teamhub.jpg',
    techTags: ['React', 'Socket.io', 'Redis'],
    repoUrl: '#',
  },
  {
    id: 'edunova',
    title: 'EduNova',
    description:
      'Interactive e-learning platform with video lessons, quizzes, and progress tracking.',
    image: '/projects/edunova.jpg',
    techTags: ['React', 'Express', 'MongoDB'],
    liveUrl: '#',
  },
  {
    id: 'localbite',
    title: 'LocalBite',
    description:
      'Food delivery app for local restaurants, with live order tracking and geolocation.',
    image: '/projects/localbite.jpg',
    techTags: ['React Native', 'Node.js', 'Mapbox'],
    liveUrl: '#',
  },
];
