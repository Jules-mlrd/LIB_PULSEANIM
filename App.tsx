import React, { useState } from 'react';
import { Scene, SceneFilter } from './types';
import { SceneCard } from './components/SceneCard';
import { AICreator } from './components/AICreator';
import { Button } from './components/Button';
import { BackgroundSphere } from './components/BackgroundSphere';
import { Search, Sliders, Zap, Terminal, Github } from 'lucide-react';

// Mock Data
const MOCK_SCENES: Scene[] = [
  {
    id: '1',
    title: 'Cicatrices d\'Or',
    author: 'PulseMaster',
    description: 'Tracés nets sur piano, flux continu sur basses lourdes.',
    imageUrl: 'https://picsum.photos/seed/gold/800/600',
    tags: ['2D', 'Gold', 'Elegant'],
    complexity: 'Medium',
    reactivity: 'Full Spectrum',
    downloadCount: 1240
  },
  {
    id: '2',
    title: 'Jardin Botanique',
    author: 'FloraDev',
    description: 'Plantes procédurales (L-Systems) qui dansent avec le vent sonore.',
    imageUrl: 'https://picsum.photos/seed/plant/800/600',
    tags: ['Procedural', 'Nature', 'L-System'],
    complexity: 'High',
    reactivity: 'Mids',
    downloadCount: 856
  },
  {
    id: '3',
    title: 'Flux de Particules',
    author: 'VectorBoy',
    description: 'Champs de vecteurs fluides réagissant aux médiums.',
    imageUrl: 'https://picsum.photos/seed/flow/800/600',
    tags: ['Particles', 'Flow field', 'Abstract'],
    complexity: 'Medium',
    reactivity: 'Mids',
    downloadCount: 2300
  },
  {
    id: '4',
    title: 'Voyage Spatial',
    author: 'Cosmos',
    description: 'Shader WebGL déformant l\'espace-temps selon l\'énergie sonore.',
    imageUrl: 'https://picsum.photos/seed/space/800/600',
    tags: ['3D', 'Shader', 'WebGL', 'Trippy'],
    complexity: 'High',
    reactivity: 'Bass',
    downloadCount: 1540
  },
  {
    id: '5',
    title: 'Neon Rain',
    author: 'CyberPunk',
    description: 'Pluie numérique cyberpunk qui change de couleur selon la hauteur des notes.',
    imageUrl: 'https://picsum.photos/seed/neon/800/600',
    tags: ['2D', 'Cyberpunk', 'Rain'],
    complexity: 'Low',
    reactivity: 'Highs',
    downloadCount: 980
  },
  {
    id: '6',
    title: 'Ghost Peaks',
    author: 'GhostAudio',
    description: 'Visualiseur de spectre haute précision (64 bandes) avec physique des pics.',
    imageUrl: 'https://picsum.photos/seed/ghost/800/600',
    tags: ['Utility', 'Spectrum', 'Analytic'],
    complexity: 'Low',
    reactivity: 'Full Spectrum',
    downloadCount: 3100
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'library' | 'ai'>('library');
  const [filter, setFilter] = useState<SceneFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredScenes = MOCK_SCENES.filter(scene => {
    const matchesSearch = scene.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          scene.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (filter === 'All') return matchesSearch;
    if (filter === '2D') return matchesSearch && scene.tags.includes('2D');
    if (filter === '3D') return matchesSearch && (scene.tags.includes('3D') || scene.tags.includes('WebGL'));
    if (filter === 'Particles') return matchesSearch && scene.tags.includes('Particles');
    if (filter === 'Shader') return matchesSearch && scene.tags.includes('Shader');
    return matchesSearch;
  });

  const handleDownload = (scene: Scene) => {
    // In a real app, this would trigger a download of the sketch file
    console.log(`Downloading ${scene.title}`);
  };

  return (
    <div className="min-h-screen text-slate-200 font-mono selection:bg-white selection:text-black relative">
      
      {/* 2D Canvas Background */}
      <BackgroundSphere />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('library')}>
            <div className="w-8 h-8 border border-white flex items-center justify-center bg-black group-hover:bg-white group-hover:text-black transition-colors">
              <Terminal size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-[0.2em] leading-none text-white">PULSE_ANIME</span>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest leading-none mt-1">Version: 2.0.4</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('library')}
              className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 transition-colors ${activeTab === 'library' ? 'text-white border-b border-white' : 'text-gray-500 hover:text-white'}`}
            >
              / Library
            </button>
            <button 
              onClick={() => setActiveTab('ai')}
              className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 transition-colors ${activeTab === 'ai' ? 'text-white border-b border-white' : 'text-gray-500 hover:text-white'}`}
            >
              / AI_Generator
            </button>
          </nav>
          
          {/* Actions */}
          <div className="flex items-center gap-3">
             <a href="#" className="text-gray-500 hover:text-white transition-colors">
               <Github size={18} />
             </a>
             <div className="h-4 w-[1px] bg-white/20"></div>
             <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(255,0,0,0.8)]"></span>
             <span className="text-[9px] text-gray-400 tracking-widest">LIVE</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {activeTab === 'library' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="border-l-2 border-white/20 pl-6 py-4">
               <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter text-white uppercase">
                 Bibliothèque<br/>De Sketches
               </h1>
               <p className="text-xs text-gray-400 max-w-xl font-mono uppercase tracking-widest leading-relaxed">
                 Index des ressources graphiques. Shaders réactifs, L-Systems, et Champs de vecteurs.
                 <br/>Accès libre. Modification autorisée.
               </p>
               <div className="mt-6 flex gap-4">
                 <Button variant="primary" size="md" onClick={() => setActiveTab('ai')}>
                    <Zap size={14} className="mr-2" />
                    Créer Concept
                 </Button>
               </div>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between sticky top-20 z-40 bg-black/90 backdrop-blur border-y border-white/10 py-3">
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar">
                <span className="text-[9px] text-gray-600 uppercase tracking-widest mr-2 hidden md:inline">Filtres:</span>
                {(['All', '2D', '3D', 'Particles', 'Shader'] as SceneFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border transition-all ${
                      filter === f 
                      ? 'bg-white text-black border-white' 
                      : 'bg-transparent text-gray-500 border-transparent hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-64 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-white transition-colors" size={14} />
                <input 
                  type="text" 
                  placeholder="SEARCH_DB..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border border-white/10 text-white pl-9 pr-4 py-1.5 font-mono text-xs focus:outline-none focus:border-white transition-all placeholder:text-gray-700"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredScenes.map(scene => (
                <SceneCard key={scene.id} scene={scene} onDownload={handleDownload} />
              ))}
            </div>

            {filteredScenes.length === 0 && (
              <div className="text-center py-20 border border-white/10 bg-white/5">
                <Sliders size={32} className="mx-auto mb-4 text-gray-600" />
                <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Aucune donnée trouvée</p>
                <Button variant="outline" className="mt-4" onClick={() => {setFilter('All'); setSearchQuery('')}}>
                  Réinitialiser
                </Button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="py-4">
            <AICreator />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-8 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-mono uppercase tracking-widest">
          <p>PulseAnime Systems &copy; 2025 // Interactivity Dept.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> System: OK</span>
             <span>Mem: 45%</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;