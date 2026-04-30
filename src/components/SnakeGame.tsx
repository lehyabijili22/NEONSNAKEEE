import React, { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (isGameOver) {
        if (e.key === 'Enter' || e.key === ' ') resetGame();
        return;
      }

      if (e.key === ' ') {
        setIsPaused(p => !p);
        return;
      }

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
          if (y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
      setDirection(directionRef.current);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        // Check self collision (ignoring the last tail segment as it will move)
        if (
          prevSnake.some(
            (segment, index) =>
              index !== prevSnake.length - 1 &&
              segment.x === newHead.x &&
              segment.y === newHead.y
          )
        ) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
          // Do not pop the tail, so it grows
        } else {
          newSnake.pop(); // Remove tail
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [direction, food, isGameOver, isPaused, score, generateFood]);

  const handleGameOver = () => {
    setIsGameOver(true);
    setHighScore((prev) => Math.max(prev, score));
  };

  return (
    <div className="flex flex-col items-center">
      {/* Score header */}
      <div className="w-full flex justify-between items-center mb-6 px-4 bg-zinc-950/60 p-4 rounded-xl border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
        <div className="flex flex-col">
          <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Score</span>
          <span className="text-cyan-400 font-mono text-2xl drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">{score}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest">High Score</span>
          <span className="text-fuchsia-400 font-mono text-2xl drop-shadow-[0_0_8px_rgba(232,121,249,0.8)]">{highScore}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative bg-zinc-950 border-2 border-zinc-800 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden">
        <div 
          className="grid gap-[1px] bg-zinc-900/50 p-[1px]"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)',
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, id) => id !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`
                  w-full h-full rounded-sm transition-all duration-75
                  ${isSnakeHead ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-10' : ''}
                  ${isSnakeBody ? 'bg-cyan-600/80 shadow-[0_0_5px_#0891b2]' : ''}
                  ${isFood ? 'bg-fuchsia-500 shadow-[0_0_15px_#d946ef] animate-pulse' : ''}
                  ${!isSnakeHead && !isSnakeBody && !isFood ? 'bg-zinc-950/80' : ''}
                `}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {isGameOver && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h2 className="text-4xl font-black text-fuchsia-500 mb-2 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">SYSTEM FAILURE</h2>
            <p className="text-cyan-400 font-mono mb-6">FINAL SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-400 font-bold uppercase tracking-wider rounded hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all active:scale-95"
            >
              Reboot Sequence
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
             <h2 className="text-3xl font-bold text-cyan-400 tracking-[0.2em] drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">PAUSED</h2>
             <p className="text-zinc-400 font-mono mt-4 text-sm mt-2">Press SPACE to resume</p>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-zinc-500 font-mono text-sm text-center">
        <p>Use <span className="text-cyan-500">ARROW KEYS</span> to move</p>
        <p>Press <span className="text-fuchsia-500">SPACE</span> to pause</p>
      </div>
    </div>
  );
}
