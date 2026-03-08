import React, { useState } from 'react';
import { Scene, SceneFilter } from './types';
import { SceneCard } from './components/SceneCard';
import { Button } from './components/Button';
import { BackgroundSphere } from './components/BackgroundSphere';
import { SamuelYanShader } from './components/sketches/SamuelYanShader';
import { Search, Sliders, Terminal, Github, X } from 'lucide-react';

// Mock Data
const MOCK_SCENES: Scene[] = [
  {
    id: '0',
    title: 'Shaders_0417_2024',
    author: 'SamuelYAN',
    description: 'Reactive WebGL shader with dynamic gradients and mouse interaction.',
    imageUrl: '/image.png',
    tags: ['Shader', 'WebGL', 'P5.js'],
    complexity: 'Medium',
    reactivity: 'Full Spectrum',
    downloadCount: 42,
    code: `import React from 'react';
import Sketch from 'react-p5';
import p5Types from 'p5';

// Placeholder shaders to make the sketch work
const vert = \`
attribute vec3 aPosition;
attribute vec2 aTexCoord;
varying vec2 vTexCoord;
void main() {
  vTexCoord = aTexCoord;
  vec4 positionVec4 = vec4(aPosition, 1.0);
  positionVec4.xy = positionVec4.xy * 2.0 - 1.0;
  gl_Position = positionVec4;
}
\`;

const frag = \`
precision mediump float;
varying vec2 vTexCoord;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform sampler2D u_texture;

void main() {
  vec2 st = gl_FragCoord.xy/u_resolution.xy;
  vec4 texColor = texture2D(u_texture, vTexCoord);
  
  // Show original texture colors
  gl_FragColor = texColor;
}
\`;

export const SamuelYanShader: React.FC = () => {
    let theShader: p5Types.Shader;
    let img: p5Types.Image | null = null;

    const setup = (p5: p5Types, canvasParentRef: Element) => {
        const mySize = Math.min(p5.windowWidth, p5.windowHeight) * 0.8;
        p5.createCanvas(mySize, mySize / 16 * 9, p5.WEBGL).parent(canvasParentRef);
        p5.noStroke();

        // Load shader
        theShader = p5.createShader(vert, frag);

        // Load image asynchronously
        p5.loadImage('/image.png', (loadedImg) => {
            img = loadedImg;
        });
    };

    const draw = (p5: p5Types) => {
        if (!theShader) return;

        p5.shader(theShader);

        theShader.setUniform("u_resolution", [p5.width, p5.height]);
        theShader.setUniform("u_time", p5.millis() / 1000.0);
        theShader.setUniform("u_frame", p5.frameCount / 1.0);
        theShader.setUniform("u_mouse", [p5.mouseX / 100.0, p5.map(p5.mouseY, 0, p5.height, p5.height, 0) / 100.0]);

        if (img) {
            theShader.setUniform("u_texture", img);
        }

        p5.rect(0, 0, p5.width, p5.height);
    };

    const windowResized = (p5: p5Types) => {
        p5.resizeCanvas(p5.windowWidth * 0.8, (p5.windowWidth * 0.8) / 16 * 9);
    };

    return <Sketch setup={setup} draw={draw} windowResized={windowResized} />;
};`
  },
  {
    id: '1',
    title: 'Golden Scars',
    author: 'PulseMaster',
    description: 'Sharp traces on piano, continuous flow on heavy bass.',
    imageUrl: 'https://picsum.photos/seed/gold/800/600',
    tags: ['2D', 'Gold', 'Elegant'],
    complexity: 'Medium',
    reactivity: 'Full Spectrum',
    downloadCount: 1240
  },
  {
    id: '2',
    title: 'Botanical Garden',
    author: 'FloraDev',
    description: 'Procedural plants (L-Systems) dancing with the sonic wind.',
    imageUrl: 'https://picsum.photos/seed/plant/800/600',
    tags: ['Procedural', 'Nature', 'L-System'],
    complexity: 'High',
    reactivity: 'Mids',
    downloadCount: 856
  },
  {
    id: '3',
    title: 'Particle Flow',
    author: 'VectorBoy',
    description: 'Fluid vector fields reacting to mids.',
    imageUrl: 'https://picsum.photos/seed/flow/800/600',
    tags: ['Particles', 'Flow field', 'Abstract'],
    complexity: 'Medium',
    reactivity: 'Mids',
    downloadCount: 2300
  },
  {
    id: '4',
    title: 'Space Voyage',
    author: 'Cosmos',
    description: 'WebGL shader warping space-time according to sound energy.',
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
    description: 'Digital cyberpunk rain changing color based on pitch.',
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
    description: 'High-precision spectrum visualizer (64 bands) with peak physics.',
    imageUrl: 'https://picsum.photos/seed/ghost/800/600',
    tags: ['Utility', 'Spectrum', 'Analytic'],
    complexity: 'Low',
    reactivity: 'Full Spectrum',
    downloadCount: 3100
  }
];

const App: React.FC = () => {
  const [filter, setFilter] = useState<SceneFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewScene, setPreviewScene] = useState<Scene | null>(null);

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
    if (scene.code) {
      const blob = new Blob([scene.code], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${scene.title}.tsx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      console.log(`Downloading ${scene.title}`);
    }
  };

  return (
    <div className="min-h-screen text-slate-200 font-mono selection:bg-white selection:text-black relative">

      {/* 2D Canvas Background */}
      <BackgroundSphere />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer group">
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
            <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 text-white border-b border-white">
              / Library
            </span>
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
        <div className="space-y-12">
          {/* Hero Section */}
          <div className="border-l-2 border-white/20 pl-6 py-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter text-white uppercase">
              Sketch<br />Library
            </h1>
            <p className="text-xs text-gray-400 max-w-xl font-mono uppercase tracking-widest leading-relaxed">
              Index of graphic resources. Reactive shaders, L-Systems, and Vector Fields.
              <br />Open access. Modification allowed.
            </p>
          </div>

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between sticky top-20 z-40 bg-black/90 backdrop-blur border-y border-white/10 py-3">
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar">
                <span className="text-[9px] text-gray-600 uppercase tracking-widest mr-2 hidden md:inline">Filters:</span>
                {(['All', '2D', '3D', 'Particles', 'Shader'] as SceneFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border transition-all ${filter === f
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
                <SceneCard
                  key={scene.id}
                  scene={scene}
                  onDownload={handleDownload}
                  onPreview={(s) => setPreviewScene(s)}
                />
              ))}
            </div>

            {filteredScenes.length === 0 && (
              <div className="text-center py-20 border border-white/10 bg-white/5">
                <Sliders size={32} className="mx-auto mb-4 text-gray-600" />
                <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">No data found</p>
                <Button variant="outline" className="mt-4" onClick={() => { setFilter('All'); setSearchQuery('') }}>
                  Reset
                </Button>
              </div>
            )}
        </div>
      </main>

      {/* Preview Modal */}
      {previewScene && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-black border border-white/20 w-full max-w-4xl max-h-[90vh] flex flex-col relative">
            <button
              onClick={() => setPreviewScene(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <X size={24} />
            </button>
            <div className="p-4 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-lg font-bold uppercase tracking-widest">{previewScene.title}</h2>
              <span className="text-xs text-gray-500 font-mono">LIVE PREVIEW</span>
            </div>
            <div className="flex-1 bg-black flex items-center justify-center overflow-hidden p-4">
              {previewScene.id === '0' ? (
                <SamuelYanShader />
              ) : (
                <div className="text-center text-gray-500">
                  <p>Preview not available for this scene.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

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