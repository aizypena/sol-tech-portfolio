import type { TechItem } from '../types';
// Simple Icons CDN — real brand logos, no fakes
const icon = (slug: string, color = 'ffffff') =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

export const techStack: TechItem[] = [
  { name: 'React', icon: icon('react', '61DAFB') },
  { name: 'TypeScript', icon: icon('typescript', '3178C6') },
  { name: 'Next.js', icon: icon('nextdotjs', '000000') },
  { name: 'Node.js', icon: icon('nodedotjs', '5FA04E') },
  { name: 'Tailwind CSS', icon: icon('tailwindcss', '06B6D4') },
  { name: 'PostgreSQL', icon: icon('postgresql', '4169E1') },
  { name: 'MongoDB', icon: icon('mongodb', '47A248') },
  { name: 'Docker', icon: icon('docker', '2496ED') },
  { name: 'Flutter', icon: icon('flutter', '02569B') },
  { name: 'Laravel', icon: icon('laravel', 'FF2D20') },
  { name: 'React Native', icon: icon('react', '61DAFB') },
  { name: 'PHP', icon: icon('php', '777BB4') },
];
