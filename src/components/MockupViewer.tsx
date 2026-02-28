import React, { useState } from 'react';
import { Download, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { downloadImage } from '../utils/file';

interface MockupViewerProps {
  mockupUrl: string | null;
  isGenerating: boolean;
  onEdit: (prompt: string) => void;
  isEditing: boolean;
}

export function MockupViewer({ mockupUrl, isGenerating, onEdit, isEditing }: MockupViewerProps) {
  const [editPrompt, setEditPrompt] = useState('');

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editPrompt.trim() && mockupUrl) {
      onEdit(editPrompt);
    }
  };

  if (isGenerating && !mockupUrl) {
    return (
      <div className="w-full h-full min-h-[400px] rounded-2xl bg-zinc-100 border border-zinc-200 flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-4" />
        <p className="text-zinc-600 font-medium">Generating your mockup...</p>
        <p className="text-zinc-400 text-sm mt-1">This usually takes 10-20 seconds</p>
      </div>
    );
  }

  if (!mockupUrl) {
    return (
      <div className="w-full h-full min-h-[400px] rounded-2xl bg-zinc-50 border border-zinc-200 flex flex-col items-center justify-center text-zinc-400">
        <Sparkles className="w-12 h-12 mb-4 opacity-20" />
        <p>Upload a logo and generate a mockup to see it here</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-4">
      <div className="relative flex-1 rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 group">
        <img 
          src={mockupUrl} 
          alt="Generated Mockup" 
          className={`w-full h-full object-contain ${isEditing || isGenerating ? 'opacity-50 blur-sm' : ''} transition-all duration-300`}
        />
        
        {(isEditing || isGenerating) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2" />
            <span className="text-indigo-900 font-medium bg-white/80 px-4 py-1 rounded-full text-sm backdrop-blur-sm shadow-sm">
              {isEditing ? 'Applying edits...' : 'Generating...'}
            </span>
          </div>
        )}

        <div className="absolute top-4 right-4">
          <button
            onClick={() => downloadImage(mockupUrl, 'mockup.jpg')}
            className="flex items-center gap-2 bg-white/90 backdrop-blur-sm text-zinc-900 px-4 py-2 rounded-full shadow-md hover:bg-white hover:scale-105 transition-all text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Export High-Res
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 p-4 shadow-sm">
        <h3 className="text-sm font-medium text-zinc-900 mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          AI Magic Edit
        </h3>
        <form onSubmit={handleEditSubmit} className="flex gap-2">
          <input
            type="text"
            value={editPrompt}
            onChange={(e) => setEditPrompt(e.target.value)}
            placeholder="e.g., 'Add a retro filter' or 'Change background to a beach'"
            className="flex-1 bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            disabled={isEditing || isGenerating}
          />
          <button
            type="submit"
            disabled={!editPrompt.trim() || isEditing || isGenerating}
            className="bg-zinc-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isEditing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Apply
          </button>
        </form>
      </div>
    </div>
  );
}
