import React, { useState } from 'react';
import { ProjectConfig } from '../types';
import { Settings, Mic2, Sparkles, BookOpen, Feather } from 'lucide-react';

interface Props {
  onSubmit: (config: ProjectConfig) => void;
}

export const ProjectSetup: React.FC<Props> = ({ onSubmit }) => {
  const [config, setConfig] = useState<ProjectConfig>({
    subject: '',
    tone: 'High-stakes, historical urgency mixed with intimate identity politics.',
    palette: 'Acoustic piano/strings clashing with aggressive industrial/pop drums.'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(config);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 animate-entrance">
      <div className="bg-slate-900/80 backdrop-blur-sm rounded-sm p-1 border-t-4 border-amber-500 shadow-2xl">
        <div className="bg-[#0f172a] p-8 md:p-12 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="flex items-center justify-center mb-8">
                <div className="h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent w-full max-w-[100px] mr-4"></div>
                <Feather className="w-6 h-6 text-amber-500" />
                <div className="h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent w-full max-w-[100px] ml-4"></div>
            </div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-white mb-2 tracking-tight">
                The Producer's Pitch
            </h2>
            <p className="text-center text-slate-400 font-serif italic mb-10">
                "Define the universe, and the music will follow."
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-8">
            <div className="group">
                <label className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-amber-500 mb-3">
                <BookOpen className="w-4 h-4" />
                <span>The High Concept (Subject)</span>
                </label>
                <input
                type="text"
                value={config.subject}
                onChange={(e) => setConfig({ ...config, subject: e.target.value })}
                className="w-full px-6 py-4 bg-slate-950 border border-slate-800 text-lg md:text-xl font-serif text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-inner"
                placeholder="e.g., The Life of Audre Lorde, or The Invention of Zero"
                required
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                    <label className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">
                    <Sparkles className="w-4 h-4" />
                    <span>Atmosphere (Tone)</span>
                    </label>
                    <textarea
                    value={config.tone}
                    onChange={(e) => setConfig({ ...config, tone: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-950 border border-slate-800 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner h-32 resize-none"
                    required
                    />
                </div>

                <div className="group">
                    <label className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-pink-400 mb-3">
                    <Mic2 className="w-4 h-4" />
                    <span>Sonic Landscape (Palette)</span>
                    </label>
                    <textarea
                    value={config.palette}
                    onChange={(e) => setConfig({ ...config, palette: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-950 border border-slate-800 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all shadow-inner h-32 resize-none"
                    required
                    />
                </div>
            </div>

            <div className="pt-4 flex justify-center">
                <button
                type="submit"
                className="group relative px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-serif font-bold tracking-wider text-lg overflow-hidden transition-all shadow-[0_0_20px_rgba(217,119,6,0.3)] hover:shadow-[0_0_30px_rgba(217,119,6,0.5)] border border-amber-400/20"
                >
                <span className="relative z-10 flex items-center space-x-3">
                    <span>COMMISSION THE BIBLE</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                </button>
            </div>
            </form>
        </div>
      </div>
      <p className="mt-6 text-center text-xs font-mono text-slate-600 uppercase tracking-widest opacity-60">
        The Dramaturg Engine v1.0 • Ready to Critique
      </p>
    </div>
  );
};