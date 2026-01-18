import React, { useState, useMemo, useEffect } from 'react';
import { ProjectSetup } from './components/ProjectSetup';
import { BibleViewer } from './components/BibleViewer';
import { SceneWorkspace } from './components/SceneWorkspace';
import { GeminiService } from './services/geminiService';
import { AppState, ProjectConfig, ShowBible, SceneArtifacts } from './types';

const App: React.FC = () => {
  
    const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem("dt_state");
    return saved ? JSON.parse(saved) : AppState.SETUP;
  });

  const [config, setConfig] = useState<ProjectConfig | null>(() => {
    const saved = localStorage.getItem("dt_config");
    return saved ? JSON.parse(saved) : null;
  });

  const [bible, setBible] = useState<ShowBible | null>(() => {
    const saved = localStorage.getItem("dt_bible");
    return saved ? JSON.parse(saved) : null;
  });

  // --- 2. THE BLACK BOX RECORDER (Auto-Save) ---
  // This runs automatically whenever 'state', 'config', or 'bible' changes.
  
  useEffect(() => {
    localStorage.setItem("dt_state", JSON.stringify(state));
    localStorage.setItem("dt_config", JSON.stringify(config));
    localStorage.setItem("dt_bible", JSON.stringify(bible));
    
    console.log("💾 Auto-saved state metadata");
  }, [state, config, bible]); 

    const gemini = useMemo(() => new GeminiService(), []);
  
    const [audioFeedbackHistory, setAudioFeedbackHistory] = useState<string>('');

    const handleProjectSubmit = async (newConfig: ProjectConfig) => {
    setConfig(newConfig);
    setState(AppState.GENERATING_BIBLE);
    
    try {
      const generatedBible = await gemini.generateShowBible(newConfig.subject, newConfig.tone, newConfig.palette);
      setBible(generatedBible);
      setState(AppState.BIBLE_REVIEW);
    } catch (err: any) {
      console.error("Failed to generate bible", err);
      alert("Critical Failure: The Muse has rejected your request. Check the console or API Key.");
      setState(AppState.SETUP);
    }
  };

  const handleBibleApprove = () => {
    setState(AppState.SCENE_SELECTION);
  };

  const handleGenerateScene = async (act: number, scene: number, feedback: string): Promise<SceneArtifacts> => {
    if (!gemini || !bible) throw new Error("Service not ready");
    return await gemini.generateScene(bible, act, scene, feedback);
  };

  // --- EMERGENCY RESET --- //

  const burnArchives = () => {
    if (window.confirm("⚠️ Burn the archives? This wipes all memory and resets the app.")) {
      localStorage.removeItem("dt_state");
      localStorage.removeItem("dt_config");
      localStorage.removeItem("dt_bible");
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen text-slate-200 selection:bg-amber-500/30">
      
      {state === AppState.SETUP && (
        <div className="min-h-screen flex flex-col justify-center py-10">
            <header className="text-center mb-6 animate-entrance">
                <h1 className="text-xl font-mono uppercase tracking-[0.5em] text-amber-500/50">The Dramaturg</h1>
            </header>
            <ProjectSetup onSubmit={handleProjectSubmit} />
        </div>
      )}

      {state === AppState.GENERATING_BIBLE && (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-950">
           <div className="relative">
             <div className="w-32 h-32 border-2 border-amber-900/30 rounded-full"></div>
             <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-amber-500 rounded-full animate-spin"></div>
           </div>
          <h2 className="text-3xl font-serif text-white mt-8 animate-pulse">Commissioning the Work...</h2>
          <div className="mt-4 font-mono text-sm text-slate-500 space-y-1 text-center">
            <p>Consulting the archives...</p>
            <p>Drafting character arcs...</p>
            <p>Composing leitmotifs...</p>
          </div>
        </div>
      )}

      {state === AppState.BIBLE_REVIEW && bible && (
        <div className="pt-0 min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
            <BibleViewer bible={bible} onApprove={handleBibleApprove} />
        </div>
      )}

      {(state === AppState.SCENE_SELECTION || state === AppState.SCENE_VIEW) && bible && (
        <SceneWorkspace 
            bible={bible} 
            onGenerateScene={handleGenerateScene} 
            onBack={() => setState(AppState.BIBLE_REVIEW)}
            audioFeedbackHistory={audioFeedbackHistory}
            onFeedbackUpdate={setAudioFeedbackHistory}
        />
      )}
{/* EMERGENCY EXIT BUTTON */}
      <button 
        onClick={burnArchives}
        className="fixed bottom-4 left-4 z-50 text-[10px] font-mono text-red-700 hover:text-red-500 opacity-40 hover:opacity-100 transition-all border border-red-900/30 px-2 py-1 rounded bg-black tracking-widest uppercase"
      >
        [Burn Archives]
      </button>

    </div>
  );
};

export default App;
