
import { Experience, Skill, Service } from './types';

export const PERSONAL_INFO = {
  name: 'Etuwewe Weyinmi',
  email: 'weyetuz@gmail.com',
  education: 'Bsc. Animal Environmental Biology',
  bio: "I serve as a high-level executive partner, seamlessly integrating elite virtual assistance with sophisticated graphic design to drive operational excellence and brand prestige. My expertise lies in harmonizing strategic administrative support with compelling visual storytelling to empower global leaders and brands. An accomplished saxophonist, I extend this commitment to excellence through world-class musical performances, curating refined atmospheres for exclusive events and private engagements.",
  roles: ['Graphic Designer', 'Virtual Assistant', 'Saxophonist']
};

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: "Brand Identity Design",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80",
    description: "High-impact visual systems crafted using Adobe Photoshop and Canva."
  },
  {
    id: 2,
    title: "Evening Serenade",
    category: "Saxophone",
    image: "https://images.unsplash.com/photo-1525994886773-080587e161c3?auto=format&fit=crop&q=80",
    description: "Premium musical accompaniment for luxury cocktail hours and private events."
  },
  {
    id: 3,
    title: "Executive Workflow System",
    category: "Virtual Assistance",
    image: "https://images.unsplash.com/photo-1454165833767-1390e74c33d2?auto=format&fit=crop&q=80",
    description: "Streamlined administrative architecture using MS Excel and specialized VA tools."
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'JG Vatua',
    role: 'Virtual Assistant',
    description: 'Expertly managed administrative operations, streamlined business workflows, and integrated graphic design solutions to enhance client productivity and brand consistency.'
  },
  {
    company: 'Divine Favour Academy',
    role: 'Biology Educator',
    description: 'Leveraged my Bsc in Animal Environmental Biology to simplify complex biological concepts for students, fostering a deep understanding of environmental science and analytical thinking.'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Canva Expert', category: 'Design' },
  { name: 'Adobe Photoshop', category: 'Design' },
  { name: 'MS Word Mastery', category: 'Administrative' },
  { name: 'Excel Data Analysis', category: 'Administrative' },
  { name: 'Strategic Time Management', category: 'Soft Skills' },
  { name: 'Crisis Communication', category: 'Soft Skills' },
  { name: 'Multidisciplinary Collaboration', category: 'Soft Skills' }
];

export const SERVICES: Service[] = [
  {
    title: 'Visual Branding',
    description: 'I create compelling graphics using Canva and Photoshop that don’t just look good—they drive professional efficiency and brand recognition.',
    icon: 'fa-wand-magic-sparkles'
  },
  {
    title: 'Executive Assistance',
    description: 'Offering seamless virtual support, from high-level administrative tasks to technical documentation in MS Word and Excel.',
    icon: 'fa-user-tie'
  },
  {
    title: 'Premium Saxophone',
    description: 'Elevating cocktails and serenades with professional saxophone performances. I deliver a premium musical atmosphere tailored to your event.',
    icon: 'fa-saxophone'
  }
];
