import React, { useState } from 'react';
import { Student, Hall } from '../types/ucc';
import { sounds } from '../utils/sound';
import { Volume2, VolumeX, Sparkles, GraduationCap } from 'lucide-react';

interface UCCHeaderProps {
  student: Student;
  currentHall: Hall;
  onAdvanceWeek: () => void;
  onOpenSlang: () => void;
}

export const UCCHeader: React.FC<UCCHeaderProps> = ({
  student,
  currentHall,
  onAdvanceWeek,
  onOpenSlang
}) => {
  const [muted, setMuted] = useState(false);

  const toggleMute = () => {
    sounds.enabled = !sounds.enabled;
    setMuted(!sounds.enabled);
    if (sounds.enabled) {
      sounds.playClick();
    }
  };

  const getAcademicHonour = (cgpa: number) => {
    if (cgpa >= 3.6) return { title: 'First Class', color: 'text-amber-400' };
    if (cgpa >= 3.0) return { title: '2nd Class Upper', color: 'text-emerald-400' };
    if (cgpa >= 2.5) return { title: '2nd Class Lower', color: 'text-sky-400' };
    if (cgpa >= 2.0) return { title: 'Third Class', color: 'text-orange-400' };
    return { title: 'Trail / Probation', color: 'text-rose-400' };
  };

  const standing = getAcademicHonour(student.cgpa);

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single text brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xl font-extrabold tracking-tight font-display text-white whitespace-nowrap">
            UCC Life
          </span>
          <span className="hidden sm:inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 whitespace-nowrap">
            By Paul Kissi Frimpong
          </span>
        </div>

        {/* Zone 2: Academic & Student Status */}
        <div className="hidden lg:flex items-center gap-6 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span className="font-semibold text-white">
              Level {student.level} · Sem {student.semester} (Wk {student.week}/14)
            </span>
          </div>

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-slate-400">CGPA:</span>
            <span className="font-mono font-bold text-white text-sm">
              {student.cgpa.toFixed(2)}
            </span>
            <span className={`font-semibold text-[11px] ${standing.color}`}>
              ({standing.title})
            </span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-slate-400">Prep:</span>
            <span className="font-mono text-sky-400 font-semibold">{student.academicPrep}%</span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-slate-400">MoMo Cash:</span>
            <span className="font-mono font-bold text-emerald-400">
              GH₵{student.cash.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-slate-400">Hall:</span>
            <span className="font-medium text-amber-300">{currentHall.moniker}</span>
          </div>

          <button
            onClick={onOpenSlang}
            className="text-xs text-slate-400 hover:text-amber-300 transition-colors whitespace-nowrap flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            UCC Lingo
          </button>
        </div>

        {/* Zone 3: Primary Action & Audio Control */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={toggleMute}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            title={muted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              onAdvanceWeek();
            }}
            disabled={student.isGraduated || student.isWithdrawn}
            className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 rounded-lg shadow-sm transition-colors whitespace-nowrap flex items-center gap-1.5 disabled:opacity-40"
          >
            <span>Next Week</span>
            <span className="text-[11px] opacity-75">▶</span>
          </button>
        </div>
      </div>
    </header>
  );
};
