import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "NEON_NIGHTS.WAV",
    artist: "SYNTH_BOT_ALPHA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "bg-cyan-500"
  },
  {
    id: 2,
    title: "CYBER_PULSE.WAV",
    artist: "NEURAL_NET_BEATS",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "bg-fuchsia-500"
  },
  {
    id: 3,
    title: "DIGITAL_HORIZON.WAV",
    artist: "ALGO_AUDIO",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "bg-cyan-400"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => {
        console.error("Audio play failed:", e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-black border-4 border-cyan-500 p-6 relative overflow-hidden shadow-[4px_4px_0px_#f0f]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-4 mb-6 border-b-4 border-fuchsia-500 pb-4">
        <div className={`w-16 h-16 border-2 border-cyan-500 ${currentTrack.color} flex items-center justify-center ${isPlaying ? 'animate-pulse' : ''} shadow-[2px_2px_0px_#0ff]`}>
          <Music className="text-black" size={32} />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-cyan-400 font-bold text-2xl truncate glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-fuchsia-500 text-lg truncate">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div 
        className="h-4 bg-black border-2 border-cyan-500 mb-6 cursor-pointer overflow-hidden relative"
        onClick={handleProgressClick}
      >
        <div 
          className={`h-full ${currentTrack.color} transition-none`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-fuchsia-500 hover:text-cyan-400 transition-none cursor-pointer"
          >
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="w-24 h-2 bg-black border-2 border-cyan-500 appearance-none cursor-pointer accent-fuchsia-500"
          />
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={prevTrack}
            className="text-cyan-400 hover:text-fuchsia-500 transition-none cursor-pointer"
          >
            <SkipBack size={28} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 flex items-center justify-center bg-fuchsia-500 text-black border-2 border-cyan-500 hover:bg-cyan-400 hover:border-fuchsia-500 transition-none cursor-pointer shadow-[2px_2px_0px_#0ff]"
          >
            {isPlaying ? <Pause size={28} className="fill-black" /> : <Play size={28} className="fill-black ml-1" />}
          </button>
          <button 
            onClick={nextTrack}
            className="text-cyan-400 hover:text-fuchsia-500 transition-none cursor-pointer"
          >
            <SkipForward size={28} />
          </button>
        </div>
      </div>
    </div>
  );
}
