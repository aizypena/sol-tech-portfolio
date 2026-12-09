import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Development',
    description:
      'Fast, accessible, and scalable web apps built with React, Next.js, and modern tooling.',
    icon: 'Globe',
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description:
      'Cross-platform iOS and Android apps with React Native — one codebase, native feel.',
    icon: 'Smartphone',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description:
      'User-first interfaces backed by research, wireframes, and polished design systems.',
    icon: 'PenTool',
  },
  {
    id: 'custom',
    title: 'Custom Software',
    description:
      'Tailored internal tools and platforms that fit your workflow — not the other way around.',
    icon: 'Code2',
  },
  {
    id: 'api',
    title: 'API & Backend',
    description:
      'Secure, well-documented REST and GraphQL APIs, with databases that scale.',
    icon: 'Server',
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    description:
      'CI/CD pipelines, containerization, and cloud infra on AWS, GCP, or Azure.',
    icon: 'Cloud',
  },
];
