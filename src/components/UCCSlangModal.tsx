import React from 'react';
import { UCC_SLANG } from '../data/uccData';
import { sounds } from '../utils/sound';
import { BookOpen, Sparkles, X } from 'lucide-react';

interface UCCSlangModalProps {
  onClose: () => void;
}

export const UCCSlangModal: React.FC<UCCSlangModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90 shrink-0">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-lg font-bold text-white font-display">
                UCC Campus Lingo &amp; Slang
              </h3>
              <p className="text-xs text-slate-400">
                Essential vocabulary for survival in the University of Cape Coast
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Slang List */}
        <div className="p-6 overflow-y-auto game-scroll space-y-3 flex-1">
          {UCC_SLANG.map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/60 rounded-xl transition-colors"
            >
              <div className="flex items-baseline justify-between mb-1">
                <span className="font-bold text-base font-display text-amber-300">
                  {item.term}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">UCC Lingo</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed mb-2">
                {item.meaning}
              </p>
              <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 text-[11px] text-slate-400 italic">
                "{item.example}"
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
