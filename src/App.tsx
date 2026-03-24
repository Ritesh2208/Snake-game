/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-digital uppercase selection:bg-fuchsia-500 selection:text-black overflow-x-hidden screen-tear">
      {/* Glitch Art Overlays */}
      <div className="static-noise" />
      <div className="scanlines" />

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <header className="flex flex-col items-center justify-center gap-2 mb-10 border-b-4 border-fuchsia-500 pb-4">
          <div className="flex items-center gap-4">
            <Gamepad2 className="text-fuchsia-500 animate-pulse" size={48} />
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-cyan-400 glitch-text" data-text="SYS.SNAKE_OS_v1.0">
              SYS.SNAKE_OS_v1.0
            </h1>
          </div>
          <p className="text-fuchsia-500 text-xl animate-pulse tracking-widest mt-2">
            &gt;&gt; NEURAL_LINK_ACTIVE
          </p>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          {/* Game Section */}
          <section className="w-full lg:w-1/2 flex justify-center border-4 border-cyan-500 p-2 relative bg-black">
            <div className="absolute top-0 left-0 w-full h-full bg-fuchsia-500/10 pointer-events-none" />
            <SnakeGame />
          </section>

          {/* Music Player Section */}
          <section className="w-full lg:w-1/2 flex flex-col items-center justify-center border-4 border-fuchsia-500 p-2 relative bg-black">
            <div className="absolute top-0 left-0 w-full h-full bg-cyan-500/10 pointer-events-none" />
            <div className="mb-6 text-center w-full bg-cyan-500 text-black p-2 border-b-4 border-black">
              <h2 className="text-3xl font-bold tracking-widest uppercase glitch-text" data-text="AUDIO_SUBSYSTEM">
                AUDIO_SUBSYSTEM
              </h2>
            </div>
            <MusicPlayer />
          </section>
        </main>
        
        <footer className="mt-12 text-center text-fuchsia-500 text-xl border-t-4 border-cyan-500 pt-4 tracking-widest">
          END_OF_LINE // {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}
