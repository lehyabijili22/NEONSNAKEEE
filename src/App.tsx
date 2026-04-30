import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 flex flex-col relative overflow-hidden">
      {/* Background neon glow effects */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Header */}
      <header className="w-full p-6 text-center z-10 relative">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_10px_rgba(217,70,239,0.3)] tracking-tighter">
          NEON<span className="font-light text-zinc-100">SNAKE</span>
        </h1>
        <p className="text-cyan-500/70 font-mono tracking-[0.3em] text-sm mt-2 uppercase">Cybernetic Entertainment System</p>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col xl:flex-row items-center justify-center p-4 gap-8 z-10 w-full max-w-7xl mx-auto">
        
        {/* Game Container */}
        <div className="flex-1 flex justify-center w-full">
          <SnakeGame />
        </div>

        {/* Sidebar / Music Player Container */}
        <div className="w-full xl:w-96 flex flex-col items-center justify-center xl:justify-start pt-8 xl:pt-16">
          <MusicPlayer />
        </div>
        
      </main>

      {/* Grid overlay for aesthetic */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
    </div>
  );
}
