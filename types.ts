export interface Scene {
  id: string;
  title: string;
  author: string;
  description: string;
  imageUrl: string;
  tags: string[];
  complexity: 'Low' | 'Medium' | 'High';
  reactivity: 'Bass' | 'Mids' | 'Highs' | 'Full Spectrum';
  downloadCount: number;
  code?: string;
}

export type SceneFilter = 'All' | '2D' | '3D' | 'Particles' | 'Shader';
