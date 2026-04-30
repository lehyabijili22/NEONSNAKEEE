import React, { useEffect, useRef, useState } from 'react';

// Common MP3 files that are free for demo purposes
const TRACKS = [
  {
    title: 'Neon Odyssey',
    artist: 'AI Gen. Artist',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    title: 'Cyberpunk Drive',
    artist: 'AI Gen. Artist',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    title: 'Synthwave Dreams',
    artist: 'AI Gen. Artist',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error('Audio play failed:', e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const handleEnded = () => {
    nextTrack();
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="bg-zinc-950/80 backdrop-blur-md border border-fuchsia-500/30 rounded-xl p-6 shadow-[0_0_20px_rgba(217,70,239,0.15)] flex flex-col items-center w-full max-w-sm">
      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-fuchsia-500 mb-4 animate-pulse flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
         <div className="w-6 h-6 bg-zinc-950 rounded-full" />
      </div>
      
      <div className="text-center mb-6 w-full">
        <h2 className="text-cyan-300 font-bold text-lg truncate drop-shadow-[0_0_5px_rgba(103,232,249,0.8)]">{currentTrack.title}</h2>
        <p className="text-fuchsia-400/80 text-sm">{currentTrack.artist}</p>
      </div>

      <div className="flex items-center space-x-6 mb-6">
        <button 
          onClick={prevTrack}
          className="text-cyan-500 hover:text-cyan-300 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all"
        >
          <SkipBack size={24} />
        </button>
        <button 
          onClick={togglePlay}
          className="p-3 bg-zinc-900 border border-fuchsia-500 rounded-full text-fuchsia-500 hover:bg-fuchsia-500/10 hover:shadow-[0_0_15px_rgba(217,70,239,0.5)] transition-all"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} className="translate-x-0.5" />}
        </button>
        <button 
          onClick={nextTrack}
          className="text-cyan-500 hover:text-cyan-300 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all"
        >
          <SkipForward size={24} />
        </button>
      </div>

      <div className="flex items-center w-full space-x-3 text-cyan-500">
        <button onClick={toggleMute} className="hover:text-cyan-300">
          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume} 
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-fuchsia-500 block"
        />
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded} 
        crossOrigin="anonymous"
      />
    </div>
  );
}
