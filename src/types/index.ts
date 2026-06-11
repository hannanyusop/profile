export interface Skill {
  category: string;
  technologies: string[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Experience {
  title: string;
  description: string;
  contributions: string[];
}

export interface Industry {
  title: string;
  description: string;
  examples: string[];
}

export interface Highlight {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  experience: string;
  headline: string;
  subheadline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}
