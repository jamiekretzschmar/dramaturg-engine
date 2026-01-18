import React, { useState } from 'react';
import { ShowBible, SceneArtifacts, SceneOutline } from '../types';
import { ScrollText, Music, Terminal, Lightbulb, PlayCircle, Download, ChevronLeft, Mic2, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ScoreViewer } from './ScoreViewer';

interface Props {
  bible: ShowBible;
  onGenerateScene: (act: number, scene: number, audioFeedback: string) => Promise<SceneArtifacts>;
  onBack: () => void;
  audioFeedbackHistory: string;
  onFeedbackUpdate: (feedback: string) => void;
}

export const SceneWorkspace: React.FC<Props> = ({ 
    bible, 
    onGenerateScene, 
    onBack,
    audioFeedbackHistory,
    onFeedbackUpdate
}) => {
  const [selectedScene, setSelectedScene] = useState<SceneOutline | null>(null);
  const [artifacts, setArtifacts] = useState<SceneArtifacts | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'script' | 'score' | 'audio' | 'staging'>('script');
  const [currentFeedback, setCurrentFeedback] = useState('');

  const handleSceneSelect = async (scene: SceneOutline) => {
    setSelectedScene(scene);
    setArtifacts(null);
    setLoading(true);
    try {
      const result = await onGenerateScene(scene.act, scene.scene, audioFeedbackHistory);
      setArtifacts(result);
    } catch (err) {
      console.error(err);
      alert("Critic's Review: Scene generation failed. The prompt was rejected.");
      setSelectedScene(null);
    } finally {
      setLoading(false);
    }
  };

  const submitFeedback = () => {
      if(!currentFeedback.trim()) return;
      const timestamp = new Date().toLocaleTimeString();
      const newEntry = `[${timestamp}] SC ${selectedScene?.act}.${selectedScene?.scene}: ${currentFeedback}`;
      const updatedHistory = audioFeedbackHistory ? `${audioFeedbackHistory}\n${newEntry}` : newEntry;
      onFeedbackUpdate(updatedHistory);
      setCurrentFeedback('');
  };

  // --- LOADING STATE ---
  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950"></div>
        <div className="relative z-10 text-center space-y-6">
            <div className="inline-block relative">
                 <div className="w-24 h-24 border-4 border-indigo-500/30 rounded-full animate-[spin_3s_linear_infinite]"></div>
                 <div className="w-24 h-24 border-t-4 border-indigo-500 rounded-full animate-[spin_1s_linear_infinite] absolute top-0 left-0"></div>
            </div>
            <h3 className="text-3xl font-serif text-white animate-pulse">Rehearsing...</h3>
            <div className="space-y-1 font-mono text-sm text-indigo-400">
                <p>Architecting rhyme schemes...</p>
                <p>Tuning the orchestra...</p>
                <p>Focusing the lights...</p>
            </div>
        </div>
      </div>
    );
  }

  // --- SCENE SELECTION (CALL BOARD) ---
  if (!selectedScene) {
    return (
      <div className="max-w-7xl mx-auto p-8 animate-entrance">
        <header className="flex items-center justify-between mb-12">
             <div>
                <button onClick={onBack} className="flex items-center text-slate-500 hover:text-amber-500 mb-4 transition-colors font-mono text-xs uppercase tracking-widest">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Return to Production Bible
                </button>
                <h2 className="text-4xl font-serif font-bold text-white">Call Board</h2>
                <p className="text-slate-400 font-serif italic mt-1">Select a scene to begin rehearsals.</p>
             </div>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bible.actStructure.map((scene, idx) => (
            <button
              key={idx}
              onClick={() => handleSceneSelect(scene)}
              className="group relative bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all duration-300 p-6 text-left flex flex-col h-64 overflow-hidden shadow-lg hover:shadow-amber-900/20"
            >
              <div className="absolute top-0 right-0 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-8 h-8 text-amber-500" />
              </div>
              <div className="font-mono text-xs font-bold text-amber-600 mb-2 tracking-widest uppercase">
                Act {scene.act} • Scene {scene.scene}
              </div>
              <h3 className="font-serif font-bold text-xl text-slate-200 group-hover:text-white mb-4 line-clamp-2 leading-tight">
                {scene.title}
              </h3>
              <p className="text-sm text-slate-400 font-serif leading-relaxed line-clamp-3 mb-auto">
                {scene.beats[0]?.description}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                 <span className="text-[10px] font-mono text-slate-600 uppercase">Status: Dark</span>
                 <span className="text-[10px] font-mono text-indigo-400 group-hover:translate-x-1 transition-transform">Run Scene &rarr;</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- WORKSPACE (REHEARSAL ROOM) ---
  return (
    <div className="h-screen flex flex-col bg-[#0b0f19] overflow-hidden animate-entrance">
      
      {/* Top Bar */}
      <div className="h-16 bg-slate-950 border-b border-slate-800 flex justify-between items-center px-6 shrink-0 z-20 shadow-md">
        <div className="flex items-center space-x-6">
          <button onClick={() => setSelectedScene(null)} className="text-slate-500 hover:text-white transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="font-serif font-bold text-slate-100 text-lg">{selectedScene.title}</h2>
            <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-amber-600">
                <span>Act {selectedScene.act}</span>
                <span>•</span>
                <span>Scene {selectedScene.scene}</span>
                <span className="bg-amber-900/30 text-amber-500 px-1 rounded ml-2">In Rehearsal</span>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
            {[
                { id: 'script', icon: ScrollText, label: 'Libretto' },
                { id: 'score', icon: Music, label: 'Score' },
                { id: 'audio', icon: Terminal, label: 'Audio Engine' },
                { id: 'staging', icon: Lightbulb, label: 'Blocking' },
            ].map((t) => (
                <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id as any)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded text-sm font-medium transition-all ${
                        activeTab === t.id 
                        ? 'bg-slate-800 text-amber-500 shadow-sm border border-slate-700' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                >
                    <t.icon className="w-4 h-4" />
                    <span className="hidden lg:inline">{t.label}</span>
                </button>
            ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative">
           
           {/* Script View - The Paper Metaphor */}
           {activeTab === 'script' && (
             <div className="max-w-3xl mx-auto bg-[#fafafa] text-slate-900 min-h-full p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] font-serif relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-200/50 to-amber-100/50"></div>
                <div className="prose prose-slate max-w-none prose-p:font-serif prose-headings:font-serif prose-headings:uppercase prose-headings:tracking-widest prose-headings:text-center prose-headings:text-slate-800">
                    <ReactMarkdown 
                        components={{
                            p: ({node, ...props}) => <p className="mb-4 leading-relaxed" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-sans font-bold text-sm tracking-wider uppercase block text-center mt-6 mb-1" {...props} />,
                            em: ({node, ...props}) => <em className="block text-slate-500 text-sm text-center italic mb-4" {...props} />,
                            blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-slate-300 pl-4 italic my-4 text-slate-700 bg-slate-100/50 py-2" {...props} />
                        }}
                    >
                        {artifacts?.script || ''}
                    </ReactMarkdown>
                </div>
             </div>
           )}

{/* Score View */}

{activeTab === 'score' && (
  <div className="max-w-4xl mx-auto bg-[#fdf6e3] text-slate-900 p-8 shadow-2xl min-h-full border-4 border-double border-slate-300">
    
    {/* Header with Export Button */}
    <div className="flex justify-between items-center border-b-2 border-slate-800 pb-4 mb-6">
      <h3 className="font-serif font-bold text-2xl">Musical Score (ABC)</h3>
      <button 
        onClick={() => navigator.clipboard.writeText(artifacts?.scoreABC || '')} 
        className="flex items-center text-xs font-bold uppercase tracking-widest hover:text-amber-600"
      >
        <Download className="w-4 h-4 mr-2" /> Copy to Clipboard
      </button>
    </div>

    {/* THE VISUALIZER */}
    {/* We pass the text string into the visualizer to be painted as music */}
    <div className="bg-white p-2 shadow-inner">
       <ScoreViewer abcNotation={artifacts?.scoreABC || ''} />
    </div>

    {/* Optional: Keep the raw text below nicely folded if you still need to debug it, 
        or remove this details block entirely if you trust the visuals. */}
    <details className="mt-8 text-xs font-mono text-slate-500 cursor-pointer">
      <summary>View Raw ABC Code</summary>
      <pre className="mt-2 p-4 bg-slate-100 overflow-x-auto">
        {artifacts?.scoreABC}
      </pre>
    </details>

  </div>
)}

           {/* Audio Code View */}
           {activeTab === 'audio' && (
             <div className="max-w-5xl mx-auto bg-[#1e1e1e] border border-slate-700 shadow-2xl min-h-full rounded-lg overflow-hidden flex flex-col">
                <div className="bg-[#252526] px-4 py-2 border-b border-black flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-xs font-mono text-slate-500">audio_engine.py</span>
                </div>
                <pre className="p-6 font-mono text-sm text-blue-300 overflow-auto flex-1">
                    {artifacts?.audioPython}
                </pre>
             </div>
           )}

           {/* Staging View */}
           {activeTab === 'staging' && (
             <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-slate-900 p-8 border-l-4 border-amber-500 shadow-xl">
                    <h3 className="font-serif font-bold text-2xl text-white mb-6 flex items-center">
                        <Lightbulb className="w-6 h-6 mr-3 text-amber-500" />
                        Production Cues
                    </h3>
                    <div className="prose prose-invert max-w-none font-mono text-sm">
                        <ReactMarkdown>{artifacts?.staging || ''}</ReactMarkdown>
                    </div>
                </div>
             </div>
           )}
        </div>

        {/* Sidebar: The Director's Bullhorn */}
        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
            <div className="p-4 bg-slate-900 border-b border-slate-800">
                <h3 className="text-sm font-bold text-amber-500 uppercase tracking-widest flex items-center">
                    <Mic2 className="w-4 h-4 mr-2" />
                    Director's Bullhorn
                </h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {audioFeedbackHistory ? (
                    <div className="space-y-3">
                        {audioFeedbackHistory.split('\n').filter(Boolean).map((note, i) => (
                            <div key={i} className="bg-slate-900 p-3 rounded border border-slate-800 text-xs text-slate-400 font-mono">
                                {note}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center p-8 opacity-30">
                        <AlertCircle className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-xs">No notes given.</p>
                    </div>
                )}
            </div>

            <div className="p-4 bg-slate-900 border-t border-slate-800">
                <textarea 
                    value={currentFeedback}
                    onChange={(e) => setCurrentFeedback(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-3 text-xs text-white h-24 mb-3 focus:ring-1 focus:ring-amber-500 focus:border-amber-500 focus:outline-none resize-none font-mono"
                    placeholder="Give notes to the audio engine (e.g. 'More reverb on the chorus', 'Faster tempo')..."
                />
                <button 
                    onClick={submitFeedback}
                    className="w-full bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold py-3 px-3 rounded uppercase tracking-widest transition-colors shadow-lg"
                >
                    Shout Note
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};
