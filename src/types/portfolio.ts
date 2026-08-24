export type ProjectStatus = 'planned' | 'in-progress' | 'available' | 'live';

export interface NavigationItem { id: string; label: string; labelEs: string }
export interface Technology { name: string; level: 1 | 2 | 3 | 4 | 5 }
export interface TechnologyGroup { id: string; label: string; labelEs: string; items: Technology[] }
export interface Experience { company: string; role: string; roleEs: string; period: string; description: string; descriptionEs: string; achievements: string[]; achievementsEs: string[]; impact?: string; impactEs?: string; technologies: string[] }
export interface ProjectLinks { sourceUrl?: string; docsUrl?: string; demoUrl?: string; architectureUrl?: string }
export interface EngineeringLabProject extends ProjectLinks {
  id: string;
  name: string;
  purpose: string;
  purposeEs: string;
  stack: string;
  architecture: string;
  status: ProjectStatus;
  accent: string;
  kind: 'infrastructure' | 'service' | 'frontend';
}
