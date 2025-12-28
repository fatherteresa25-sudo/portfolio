import { Project, SkillData } from './types';

export const HERO_TITLE = "Crafting Digital Experiences";
export const HERO_SUBTITLE = "Creative Developer & UI/UX Designer specialized in building immersive web applications.";

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neon Nexus',
    description: 'A futuristic dashboard for managing IoT devices with real-time data visualization.',
    image: 'https://picsum.photos/800/600?random=1',
    tags: ['React', 'Three.js', 'WebSocket'],
  },
  {
    id: '2',
    title: 'Aether Lens',
    description: 'AI-powered photography assistant that suggests composition improvements.',
    image: 'https://picsum.photos/800/600?random=2',
    tags: ['Gemini API', 'TypeScript', 'Tailwind'],
  },
  {
    id: '3',
    title: 'Orbit Commerce',
    description: '3D product configurator for high-end furniture brands.',
    image: 'https://picsum.photos/800/600?random=3',
    tags: ['R3F', 'Shopify', 'WebGL'],
  },
  {
    id: '4',
    title: 'Echo Social',
    description: 'Decentralized social media platform with privacy-first architecture.',
    image: 'https://picsum.photos/800/600?random=4',
    tags: ['Next.js', 'Solidity', 'Graph Protocol'],
  },
];

export const SKILLS: SkillData[] = [
  { name: 'React/Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Three.js/WebGL', level: 85, category: 'Design' },
  { name: 'Node.js', level: 80, category: 'Backend' },
  { name: 'Gemini AI', level: 88, category: 'AI' },
  { name: 'UI/UX Design', level: 75, category: 'Design' },
];
