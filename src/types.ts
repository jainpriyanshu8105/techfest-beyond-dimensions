export type ThemeColor = 'cyan' | 'purple' | 'emerald' | 'amber';

export interface ThemeConfig {
  id: ThemeColor;
  name: string;
  primary: string;
  glow: string;
  accent: string;
  bgGrad: string;
  threeColor: string;
  threeEmissive: string;
}

export interface TechnologyItem {
  id: string;
  title: string;
  category: string;
  description: string;
  specs: string[];
  color: string;
  modelType: 'ai' | 'robotics' | 'quantum';
}

export interface TimelineMilestone {
  year: string;
  title: string;
  stage: string;
  description: string;
  impact: string;
  status: 'active' | 'upcoming' | 'speculative';
  tags: string[];
}

export type GeometryType = 'core' | 'torus' | 'icosahedron' | 'hypercube';
