import React from 'react';
import { Scene } from '../types';
import { Download, Activity } from 'lucide-react';
import { Button } from './Button';

interface SceneCardProps {
  scene: Scene;
  onDownload: (scene: Scene) => void;
  onPreview?: (scene: Scene) => void;
}

export const SceneCard: React.FC<SceneCardProps> = ({ scene, onDownload, onPreview }) => {
  return (
    <div className="group relative bg-black border border-white/10 hover:border-white/40 transition-colors duration-300 flex flex-col h-full">

      {/* Image Header */}
      <div className="relative h-40 overflow-hidden border-b border-white/10">
        <img
          src={scene.imageUrl}
          alt={scene.title}
          className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />

        {/* Tech Badge */}
        <div className="absolute top-0 right-0 bg-black border-l border-b border-white/20 p-1 px-2">
          <span className="text-[9px] font-mono uppercase tracking-widest text-white flex items-center gap-1">
            <Activity size={10} />
            {scene.reactivity}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-2 group-hover:text-gray-200 truncate">
          {scene.title}
        </h3>

        <p className="text-[10px] text-gray-500 font-mono leading-relaxed mb-4 line-clamp-2 uppercase">
          {scene.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {scene.tags.map(tag => (
            <span key={tag} className="text-[9px] px-1.5 py-0.5 border border-white/10 text-gray-500 uppercase tracking-widest">
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-end justify-between pt-3 border-t border-white/5">
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] text-gray-600 uppercase tracking-widest">Author</span>
            <span className="text-[10px] text-gray-300 font-mono uppercase">{scene.author}</span>
          </div>

          <div className="flex gap-2">
            {scene.code && (
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onPreview?.(scene);
                }}
                className="!px-2 !py-1 hover:bg-white hover:text-black transition-colors"
              >
                <Activity size={12} className="mr-1" />
                PREVIEW
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onDownload(scene);
              }}
              className="!px-2 !py-1 hover:bg-white hover:text-black transition-colors"
            >
              <Download size={12} className="mr-1" />
              DL:{scene.downloadCount}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};