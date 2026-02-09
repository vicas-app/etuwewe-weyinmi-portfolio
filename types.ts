
export interface Experience {
  company: string;
  role: string;
  description: string;
}

export interface Skill {
  name: string;
  category: 'Design' | 'Administrative' | 'Soft Skills';
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}
