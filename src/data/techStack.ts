import type { TechItem } from '../types';
import awsIcon from '../assets/aws.svg';

// Simple Icons CDN — real brand logos, no fakes
const icon = (slug: string, color = 'ffffff') =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

export const techStack: TechItem[] = [
  { name: 'React', icon: icon('react', '61DAFB') },
  { name: 'TypeScript', icon: icon('typescript', '3178C6') },
  { name: 'Next.js', icon: icon('nextdotjs') },
  { name: 'Node.js', icon: icon('nodedotjs', '5FA04E') },
  { name: 'Tailwind CSS', icon: icon('tailwindcss', '06B6D4') },
  { name: 'PostgreSQL', icon: icon('postgresql', '4169E1') },
  { name: 'MongoDB', icon: icon('mongodb', '47A248') },
  { name: 'Docker', icon: icon('docker', '2496ED') },
  { name: 'AWS', icon: awsIcon },
  { name: 'GraphQL', icon: icon('graphql', 'E10098') },
  { name: 'React Native', icon: icon('react', '61DAFB') },
  { name: 'Vite', icon: icon('vite', '646CFF') },
];
