import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../../utils/sound';
import { City } from '../../types/game';
import { Trophy, AlertCircle, Play, RotateCcw } from 'lucide-react';

interface TrafficRunnerProps {
  city: City;
  onFinish: (score: number, cashEarned: number) => void;
  onClose: () => void;
}

interface Obstacle {
  id: number;
  lane: number; // 0, 1, 2
  y: number; // 0 to 100%
  type: 'pothole' | 'agbero' | 'passenger';
  emoji: string;
  name: string;
}

export const TrafficRunner: React.FC<TrafficRunnerProps> = ({ city, onFinish, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [lane, setLane] = useState(1); // 0 (left), 1 (center), 2 (right)
  const [score, setScore] = useState(0);
  const [cashCollected, setCashCollected] = useState(0);
  const [health, setHealth] = useState(100);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const nextId = useRef(1);

  const vehicleEmoji = city === 'accra' ? '🚐' : '🚌';
  const vehicleName = city === 'accra' ? 'Trotro Bus' : 'Yellow Danfo';
  const currencySymbol = city === 'accra' ? 'GH₵' : '₦';
  const cashMultiplier = city === 'accra' ? 5 : 500;

  // Key controls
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

  // Main game ticker
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(() => {
      // Move obstacles down
      setObstacles((prev) => {
        const nextObstacles: Obstacle[] = [];
        let playerHit = false;
        let passengerPicked = false;

        for (const obs of prev) {
          const newY = obs.y + 4.5;

          // Collision detection (near bottom where player is, approx y between 75 and 90)
          if (newY >= 75 && newY <= 90 && obs.lane === lane) {
            if (obs.type === 'passenger') {
              passengerPicked = true;
              setCashCollected((c) => c + cashMultiplier * 2);
              sounds.playCash();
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

        if (passengerPicked) {
          setScore((s) => s + 50);
        } else if (!playerHit) {
          setScore((s) => s + 10);
        }

        // Randomly spawn new obstacles
        if (Math.random() < 0.28 && nextObstacles.length < 5) {
          const spawnLane = Math.floor(Math.random() * 3);
          const rand = Math.random();
          let type: 'pothole' | 'agbero' | 'passenger' = 'pothole';
          let emoji = '🕳️';
          let name = 'Pothole';

          if (rand < 0.4) {
            type = 'passenger';
            emoji = '🙋🏾';
            name = city === 'accra' ? 'Circle Passenger' : 'Oshodi Commuter';
          } else if (rand < 0.7) {
            type = 'agbero';
            emoji = city === 'accra' ? '👮' : '🛑';
            name = city === 'accra' ? 'Traffic Police' : 'Agbero Checkpoint';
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
    }, 120);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, lane, city, cashMultiplier]);

  const startGame = () => {
    sounds.playTrotroHorn();
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setHealth(100);
    setCashCollected(0);
    setObstacles([]);
    setLane(1);
  };

  const handleFinish = () => {
    onFinish(score, cashCollected);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              {city === 'accra' ? 'Accra Highway Trotro Rush' : 'Lagos Danfo Expressway Rush'}
            </h3>
            <p className="text-xs text-slate-400">
              Dodge potholes & checkpoints, pick up passengers!
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white px-2 py-1 text-sm font-medium rounded-lg"
          >
            ✕
          </button>
        </div>

        {/* Game Stats HUD */}
        <div className="grid grid-cols-3 gap-2 px-6 py-3 bg-slate-950 border-b border-slate-800 text-xs">
          <div className="flex flex-col">
            <span className="text-slate-400">Bus Health</span>
            <span className={`font-mono font-bold ${health > 40 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {health}%
            </span>
          </div>
          <div className="flex flex-col text-center">
            <span className="text-slate-400">Distance Score</span>
            <span className="font-mono font-bold text-amber-400">{score} pts</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-slate-400">Fares Made</span>
            <span className="font-mono font-bold text-emerald-400">
              {currencySymbol}{cashCollected.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Road Arena */}
        <div className="relative h-96 bg-stone-900 overflow-hidden select-none border-x-4 border-amber-500/40">
          {/* Road markings */}
          <div className="absolute inset-0 grid grid-cols-3 divide-x-2 divide-dashed divide-amber-400/30">
            <div className="h-full"></div>
            <div className="h-full"></div>
            <div className="h-full"></div>
          </div>

          {/* Road Asphalt lines movement effect */}
          {isPlaying && (
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.03)_100%)] pointer-events-none" />
          )}

          {/* Falling Obstacles */}
          {obstacles.map((obs) => {
            const laneLeftPercent = obs.lane === 0 ? '16.6%' : obs.lane === 1 ? '50%' : '83.3%';
            return (
              <div
                key={obs.id}
                className="absolute transform -translate-x-1/2 flex flex-col items-center transition-all duration-100 ease-linear"
                style={{
                  top: `${obs.y}%`,
                  left: laneLeftPercent
                }}
              >
                <span className="text-3xl filter drop-shadow-md">{obs.emoji}</span>
                <span className="text-[10px] text-slate-300 font-semibold bg-black/70 px-1.5 py-0.5 rounded">
                  {obs.name}
                </span>
              </div>
            );
          })}

          {/* Player Vehicle */}
          <div
            className="absolute bottom-6 transform -translate-x-1/2 flex flex-col items-center transition-all duration-150 ease-out"
            style={{
              left: lane === 0 ? '16.6%' : lane === 1 ? '50%' : '83.3%'
            }}
          >
            <span className="text-4xl filter drop-shadow-lg">{vehicleEmoji}</span>
            <span className="text-[11px] text-amber-300 font-bold bg-slate-900/90 px-2 py-0.5 rounded-full border border-amber-500/40">
              {vehicleName}
            </span>
          </div>

          {/* Start Overlay */}
          {!isPlaying && !gameOver && (
            <div className="absolute inset-0 bg-slate-950/85 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-5xl mb-3">{vehicleEmoji}</span>
              <h4 className="text-xl font-bold text-white mb-2 font-display">
                {city === 'accra' ? 'Ready to Ride Circle to Kaneshie?' : 'Ready to Hit Oshodi Expressway?'}
              </h4>
              <p className="text-sm text-slate-300 mb-6 max-w-sm">
                Use <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-xs">←</kbd> and <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-xs">→</kbd> arrow keys (or tap buttons below) to switch lanes. Tap spacebar or horn to blast the horn!
              </p>
              <button
                onClick={startGame}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg transition-colors"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Shift
              </button>
            </div>
          )}

          {/* Game Over Overlay */}
          {gameOver && (
            <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-6 text-center">
              <AlertCircle className="w-12 h-12 text-rose-500 mb-2" />
              <h4 className="text-xl font-bold text-white mb-1 font-display">Bus Broke Down!</h4>
              <p className="text-xs text-slate-400 mb-4">
                Potholes and checkpoints took their toll on your vehicle.
              </p>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-6 w-full max-w-xs text-sm">
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Total Fares:</span>
                  <span className="font-bold text-emerald-400">
                    {currencySymbol}{cashCollected.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Distance Score:</span>
                  <span className="font-bold text-amber-400">{score}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={startGame}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Try Again
                </button>
                <button
                  onClick={handleFinish}
                  className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg shadow-md transition-colors"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  Deposit &amp; Return
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile / Screen Touch Controls */}
        <div className="flex items-center justify-between p-4 bg-slate-950 border-t border-slate-800 gap-3">
          <button
            onClick={() => {
              if (isPlaying) {
                setLane((prev) => Math.max(0, prev - 1));
                sounds.playClick();
              }
            }}
            disabled={!isPlaying}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-40 text-white font-bold rounded-xl text-center text-sm transition-colors"
          >
            ◀ Move Left
          </button>
          <button
            onClick={() => sounds.playTrotroHorn()}
            className="px-4 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-sm"
            title="Honk Trotro Horn"
          >
            📢 Honk!
          </button>
          <button
            onClick={() => {
              if (isPlaying) {
                setLane((prev) => Math.min(2, prev + 1));
                sounds.playClick();
              }
            }}
            disabled={!isPlaying}
            className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-40 text-white font-bold rounded-xl text-center text-sm transition-colors"
          >
            Move Right ▶
          </button>
        </div>
      </div>
    </div>
  );
};
