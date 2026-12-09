export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techTags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  socials: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export interface TechItem {
  name: string;
  icon: string; // lucide icon name or asset path
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company: string;
  avatar?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  socials: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}
