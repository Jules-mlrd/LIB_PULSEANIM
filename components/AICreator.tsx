import React, { useState } from 'react';
import { generateSceneConcept } from '../services/geminiService';
import { AIResponse } from '../types';
import { Button } from './Button';
import { Sparkles, Code, Cpu, AlertCircle, Copy, Check, Terminal } from 'lucide-react';

export const AICreator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await generateSceneConcept(prompt);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue lors de la génération.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
        navigator.clipboard.writeText(result.p5PseudoCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto glass-panel p-1 rounded-none border border-zinc-800">
      <div className="bg-black/80 p-6 md:p-10 relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        
        <div className="relative z-10 text-center mb-10">
          <div className="inline-flex items-center gap-2 border border-neon-purple/50 text-neon-purple px-3 py-1 text-xs font-mono uppercase tracking-widest mb-4 rounded-full bg-neon-purple/5 shadow-[0_0_10px_rgba(188,19,254,0.2)]">
            <Sparkles size={12} />
            Module IA Activé
          </div>
          <h2 className="text-4xl font-black text-white font-mono tracking-tighter mb-2">
            CONCEPTEUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">SYNTHÉTIQUE</span>
          </h2>
          <p className="text-zinc-500 font-mono text-sm max-w-lg mx-auto">
            Entrez les paramètres de votre vision. Le système générera le code shader et la logique p5.js correspondante.
          </p>
        </div>

        <div className="relative mb-8 max-w-3xl mx-auto">
          <div className="absolute top-0 left-0 p-2 text-zinc-600">
             <Terminal size={16} />
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="SYSTEM INPUT: Décrivez une ambiance réactive (ex: Vagues de néon distordues par la basse...)"
            className="w-full bg-zinc-900/50 border border-zinc-700 text-neon-cyan font-mono text-sm rounded-none p-4 pl-10 min-h-[140px] focus:ring-1 focus:ring-neon-cyan focus:border-neon-cyan transition-all resize-none placeholder:text-zinc-700"
          />
          <div className="absolute bottom-4 right-4 z-20">
            <Button 
              onClick={handleGenerate} 
              disabled={loading || !prompt.trim()}
              variant="primary"
              className="gap-2 shadow-lg"
            >
              {loading ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-black border-t-transparent rounded-full" />
                  PROCESSING...
                </>
              ) : (
                <>
                  <Cpu size={16} />
                  COMPILER
                </>
              )}
            </Button>
          </div>
        </div>

        {error && (
          <div className="max-w-3xl mx-auto bg-red-900/10 border border-red-500/50 text-red-400 p-4 font-mono text-sm flex items-center gap-3">
            <AlertCircle size={16} />
            ERROR: {error}
          </div>
        )}

        {result && (
          <div className="max-w-4xl mx-auto animate-float space-y-6 mt-12 border-t border-zinc-800 pt-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Concept Info */}
              <div className="space-y-4">
                 <h3 className="text-xl font-bold text-white font-mono flex items-center gap-3">
                   <span className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
                   {result.conceptName}
                 </h3>
                 <div className="p-4 border-l-2 border-neon-cyan/50 bg-neon-cyan/5 text-zinc-300 text-sm leading-relaxed font-mono">
                   {result.technicalDescription}
                 </div>
              </div>

              {/* Code Block */}
              <div className="bg-black border border-zinc-800 relative group font-mono text-xs shadow-2xl">
                <div className="flex justify-between items-center px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
                  <span className="text-neon-purple flex items-center gap-2">
                    <Code size={14} />
                    SRC/MAIN.TS
                  </span>
                  <button 
                    onClick={copyToClipboard}
                    className="text-zinc-500 hover:text-white transition-colors"
                    title="Copier"
                  >
                    {copied ? <Check size={14} className="text-neon-green" /> : <Copy size={14} />}
                  </button>
                </div>
                <div className="p-4 overflow-x-auto">
                  <pre className="text-zinc-400 whitespace-pre-wrap">
                    <code className="language-typescript">
                      {result.p5PseudoCode}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};