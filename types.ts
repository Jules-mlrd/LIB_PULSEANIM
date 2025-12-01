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
}

export type SceneFilter = 'All' | '2D' | '3D' | 'Particles' | 'Shader';

export interface AIResponse {
  conceptName: string;
  technicalDescription: string;
  p5PseudoCode: string;
}
