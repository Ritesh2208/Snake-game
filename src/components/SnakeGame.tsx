import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';
import { RotateCcw, Skull, Trophy } from 'lucide-react';

export function SnakeGame() {
  const {
    snake,
    food,
    isGameOver,
    isPaused,
    score,
    highScore,
    resetGame,
    GRID_SIZE,
  } = useSnakeGame();

  const scoreText = `SCORE: ${score.toString().padStart(4, '0')}`;
  const highScoreText = `HIGH: ${highScore.toString().padStart(4, '0')}`;

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div className="flex justify-between w-full mb-4 px-4 py-2 bg-fuchsia-500 text-black border-4 border-cyan-500 shadow-[4px_4px_0px_#0ff]">
        <div 
          className="font-digital text-4xl glitch-text"
          data-text={scoreText}
        >
          {scoreText}
        </div>
        <div 
          className="font-digital text-4xl glitch-text"
          data-text={highScoreText}
        >
          {highScoreText}
        </div>
      </div>

      <div className="relative bg-black border-4 border-fuchsia-500 shadow-[4px_4px_0px_#f0f] overflow-hidden">
        <div 
          className="grid gap-px bg-cyan-500/20 p-1"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const snakeIndex = snake.findIndex(segment => segment.x === x && segment.y === y);
            const isSnakeHead = snakeIndex === 0;
            const isSnakeBody = snakeIndex > 0;
            const isFood = food.x === x && food.y === y;

            let segmentClass = "w-full h-full transition-none ";
            let segmentStyle: React.CSSProperties = {};

            if (isSnakeHead) {
              segmentClass += "bg-cyan-400 z-10";
            } else if (isSnakeBody) {
              const opacity = Math.max(0.15, 1 - (snakeIndex / snake.length));
              segmentStyle = {
                backgroundColor: `rgba(34, 211, 238, ${opacity})`,
              };
              segmentClass += "z-0";
            } else if (isFood) {
              segmentClass += "bg-fuchsia-500 animate-pulse";
            } else {
              segmentClass += "bg-black";
            }

            return (
              <div
                key={i}
                className={segmentClass}
                style={segmentStyle}
              />
            );
          })}
        </div>

        {isGameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-sm gap-6 border-4 border-red-500">
            <Skull size={80} className="text-red-500 animate-pulse" />
            
            <div className="flex items-center gap-3 text-cyan-400">
              <Trophy size={40} />
              <span className="font-digital text-4xl glitch-text" data-text={score}>{score}</span>
            </div>

            <button
              onClick={resetGame}
              className="mt-4 flex items-center justify-center p-4 bg-black text-fuchsia-500 border-4 border-fuchsia-500 hover:bg-fuchsia-500 hover:text-black transition-none cursor-pointer group shadow-[4px_4px_0px_#0ff]"
            >
              <RotateCcw size={40} className="group-hover:-rotate-180 transition-transform duration-500" />
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm border-4 border-cyan-500">
            <h2 className="text-5xl font-bold text-fuchsia-500 mb-6 tracking-widest glitch-text" data-text="PAUSED">PAUSED</h2>
            <p className="text-cyan-400 font-digital text-2xl animate-pulse">AWAITING_INPUT</p>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-fuchsia-500 font-digital text-xl text-center border-2 border-cyan-500 p-2 bg-black shadow-[2px_2px_0px_#f0f]">
        INPUT: <span className="text-cyan-400">ARROWS</span> / <span className="text-cyan-400">WASD</span><br/>
        HALT: <span className="text-cyan-400">SPACE</span>
      </div>
    </div>
  );
}
