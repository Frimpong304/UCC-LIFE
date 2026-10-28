import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../../utils/sound';
import { Trophy, AlertCircle, Play, RotateCcw } from 'lucide-react';

interface PragyaRushProps {
  onFinish: (score: number, cashEarned: number, prepBonus: number) => void;
  onClose: () => void;
}

interface Obstacle {
  id: number;
  lane: number; // 0, 1, 2
  y: number; // 0 to 100%
  type: 'goat' | 'pothole' | 'apor' | 'student';
  emoji: string;
  name: string;
}

export const PragyaRush: React.FC<PragyaRushProps> = ({ onFinish, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [lane, setLane] = useState(1); // 0 (left), 1 (center), 2 (right)
  const [score, setScore] = useState(0);
  const [cashCollected, setCashCollected] = useState(0);
  const [prepBonus, setPrepBonus] = useState(0);
  const [health, setHealth] = useState(100);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const nextId = useRef(1);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying || gameOver) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setLane((prev) => Math.max(0, prev - 1));
        sounds.playClick();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setLane((prev) => Math.min(2, prev + 1));
        sounds.playClick();
      } else if (e.key === ' ' || e.key === 'h' || e.key === 'H') {
        sounds.playTrotroHorn();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, gameOver]);

  // Main game loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(() => {
      setObstacles((prev) => {
        const nextObstacles: Obstacle[] = [];
        let playerHit = false;

        for (const obs of prev) {
          const newY = obs.y + 4.2;

          // Check collision near bottom
          if (newY >= 75 && newY <= 90 && obs.lane === lane) {
            if (obs.type === 'apor') {
              sounds.playCash();
              setPrepBonus((p) => p + 3);
              setScore((s) => s + 40);
            } else if (obs.type === 'student') {
              sounds.playCash();
              setCashCollected((c) => c + 5);
              setScore((s) => s + 30);
            } else {
              playerHit = true;
              sounds.playAlert();
              setHealth((h) => {
                const newH = Math.max(0, h - 35);
                if (newH <= 0) {
                  setGameOver(true);
                  setIsPlaying(false);
                }
                return newH;
              });
            }
          } else if (newY < 105) {
            nextObstacles.push({ ...obs, y: newY });
          }
        }

        if (!playerHit) {
          setScore((s) => s + 10);
        }

        // Spawn new obstacles
        if (Math.random() < 0.28 && nextObstacles.length < 5) {
          const spawnLane = Math.floor(Math.random() * 3);
          const rand = Math.random();
          let type: 'goat' | 'pothole' | 'apor' | 'student' = 'pothole';
          let emoji = '🕳️';
          let name = 'Pothole';

          if (rand < 0.35) {
            type = 'apor';
            emoji = '📑';
            name = 'Lecture Apor';
          } else if (rand < 0.6) {
            type = 'student';
            emoji = '🎒';
            name = 'Science Student';
          } else if (rand < 0.8) {
            type = 'goat';
            emoji = '🐐';
            name = 'Cape Coast Goat';
          }

          nextObstacles.push({
            id: nextId.current++,
            lane: spawnLane,
            y: -5,
            type,
            emoji,
            name
          });
        }

        return nextObstacles;
      });
    }, 110);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, lane]);

  const startGame = () => {
    sounds.playTrotroHorn();
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setHealth(100);
    setCashCollected(0);
    setPrepBonus(0);
    setObstacles([]);
    setLane(1);
  };

  const handleFinish = () => {
    onFinish(score, cashCollected, prepBonus);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              UCC Pragya Dash (Amamoma ➔ Science Gate)
            </h3>
            <p className="text-xs text-slate-400">
              Dodge goats &amp; potholes, pick up lecture apor and running students!
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white px-2 py-1 text-sm font-medium"
          >
            ✕
          </button>
        </div>

        {/* HUD */}
        <div className="grid grid-cols-3 gap-2 px-6 py-3 bg-slate-950 border-b border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block mb-0.5">Pragya Health</span>
            <span className={`font-mono font-bold ${health > 35 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {health}%
            </span>
          </div>
          <div className="text-center">
            <span className="text-slate-400 block mb-0.5">Apor Collected</span>
            <span className="font-mono font-bold text-amber-400">+{prepBonus}% Prep</span>
          </div>
          <div className="text-right">
            <span className="text-slate-400 block mb-0.5">Fares Earned</span>
            <span className="font-mono font-bold text-emerald-400">GH₵{cashCollected}</span>
          </div>
        </div>

        {/* Road Track */}
        <div className="relative h-96 bg-stone-900 overflow-hidden select-none border-x-4 border-amber-400/50">
          <div className="absolute inset-0 grid grid-cols-3 divide-x-2 divide-dashed divide-amber-400/30">
            <div className="h-full"></div>
            <div className="h-full"></div>
            <div className="h-full"></div>
          </div>

          {/* Obstacles */}
          {obstacles.map((obs) => {
            const laneLeft = obs.lane === 0 ? '16.6%' : obs.lane === 1 ? '50%' : '83.3%';
            return (
              <div
                key={obs.id}
                className="absolute transform -translate-x-1/2 flex flex-col items-center transition-all duration-100 ease-linear"
                style={{ top: `${obs.y}%`, left: laneLeft }}
              >
                <span className="text-3xl filter drop-shadow">{obs.emoji}</span>
                <span className="text-[10px] text-slate-300 font-semibold bg-black/75 px-1.5 py-0.5 rounded">
                  {obs.name}
                </span>
              </div>
            );
          })}

          {/* Player Pragya Tricycle */}
          <div
            className="absolute bottom-6 transform -translate-x-1/2 flex flex-col items-center transition-all duration-150 ease-out"
            style={{ left: lane === 0 ? '16.6%' : lane === 1 ? '50%' : '83.3%' }}
          >
            <span className="text-4xl filter drop-shadow-xl">🛺</span>
            <span className="text-[10px] text-slate-950 font-bold bg-amber-400 px-2 py-0.5 rounded-full border border-amber-300 shadow">
              Yellow Pragya
            </span>
          </div>

          {/* Start Screen */}
          {!isPlaying && !gameOver && (
            <div className="absolute inset-0 bg-slate-950/85 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-5xl mb-3">🛺</span>
              <h4 className="text-xl font-bold text-white mb-2 font-display">
                Quiz Starts in 10 Minutes!
              </h4>
              <p className="text-xs text-slate-300 mb-6 max-w-xs leading-relaxed">
                Pilot the yellow Pragya through Cape Coast backroads. Use arrow buttons or A/D keys to switch lanes!
              </p>
              <button
                onClick={startGame}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl shadow-lg transition-colors text-xs"
              >
                <Play className="w-4 h-4 fill-current" />
                Rev Engine &amp; Dash!
              </button>
            </div>
          )}

          {/* Game Over Screen */}
          {gameOver && (
            <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-6 text-center">
              <AlertCircle className="w-12 h-12 text-rose-500 mb-2" />
              <h4 className="text-xl font-bold text-white mb-1 font-display">Tricycle Tire Burst!</h4>
              <p className="text-xs text-slate-400 mb-4">
                You hit a Cape Coast speed bump at full throttle!
              </p>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-6 w-full max-w-xs text-xs">
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Apor Bonus:</span>
                  <span className="font-bold text-amber-400">+{prepBonus}% Prep</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Fares Earned:</span>
                  <span className="font-bold text-emerald-400">GH₵{cashCollected}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={startGame}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg"
                >
                  <RotateCcw className="w-3.5 h-3.5 inline mr-1" />
                  Restart
                </button>
                <button
                  onClick={handleFinish}
                  className="px-5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg shadow"
                >
                  <Trophy className="w-3.5 h-3.5 inline mr-1" />
                  Save Rewards
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Touch Controls */}
        <div className="flex items-center justify-between p-4 bg-slate-950 border-t border-slate-800 gap-3">
          <button
            onClick={() => {
              if (isPlaying) {
                setLane((prev) => Math.max(0, prev - 1));
                sounds.playClick();
              }
            }}
            disabled={!isPlaying}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-40 text-white font-bold rounded-xl text-center text-xs transition-colors"
          >
            ◀ Steer Left
          </button>
          <button
            onClick={() => sounds.playTrotroHorn()}
            className="px-4 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-sm"
          >
            📢 Beep Horn
          </button>
          <button
            onClick={() => {
              if (isPlaying) {
                setLane((prev) => Math.min(2, prev + 1));
                sounds.playClick();
              }
            }}
            disabled={!isPlaying}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-40 text-white font-bold rounded-xl text-center text-xs transition-colors"
          >
            Steer Right ▶
          </button>
        </div>
      </div>
    </div>
  );
};
