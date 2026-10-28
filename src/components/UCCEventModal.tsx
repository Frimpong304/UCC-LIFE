import React from 'react';
import { UCCLifeEvent, UCCEventOption, Student } from '../types/ucc';
import { sounds } from '../utils/sound';
import { AlertCircle, Flame, Sparkles, MapPin, CheckCircle } from 'lucide-react';

interface UCCEventModalProps {
  event: UCCLifeEvent;
  student: Student;
  onSelectOption: (option: UCCEventOption) => void;
}

export const UCCEventModal: React.FC<UCCEventModalProps> = ({
  event,
  student,
  onSelectOption
}) => {
  const getCategoryIcon = () => {
    switch (event.category) {
      case 'hall':
        return <Flame className="w-5 h-5 text-red-500" />;
      case 'quiz':
      case 'exam':
        return <AlertCircle className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950/70 border-b border-slate-800 flex items-center gap-3">
          {getCategoryIcon()}
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              <MapPin className="w-3 h-3 text-amber-400" />
              <span>{event.location}</span>
            </div>
            <h3 className="text-lg font-bold text-white font-display leading-tight">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Story Body */}
        <div className="p-6">
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6 font-medium bg-slate-800/40 p-4 rounded-xl border border-slate-800">
            {event.prompt}
          </p>

          {/* Options */}
          <div className="space-y-3">
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">
              Choose your response:
            </span>

            {event.options.map((option, idx) => {
              const requiresCash = option.requires?.cash;
              const cannotAfford = requiresCash !== undefined && student.cash < requiresCash;

              return (
                <button
                  key={idx}
                  disabled={cannotAfford}
                  onClick={() => {
                    sounds.playClick();
                    onSelectOption(option);
                  }}
                  className={`w-full p-4 text-left rounded-xl border transition-all text-xs flex flex-col gap-1.5 ${
                    cannotAfford
                      ? 'bg-slate-900/40 border-slate-800/60 text-slate-500 cursor-not-allowed'
                      : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 hover:border-amber-400/60 text-slate-100 hover:shadow-md'
                  }`}
                >
                  <span className="font-semibold text-sm text-white">
                    {idx + 1}. {option.text}
                  </span>

                  {/* Impact Summary */}
                  <div className="flex flex-wrap gap-2 text-[11px] mt-1 text-slate-400">
                    {option.statDeltas.cgpa !== undefined && (
                      <span className={option.statDeltas.cgpa >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                        {option.statDeltas.cgpa >= 0 ? '+' : ''}{option.statDeltas.cgpa} CGPA
                      </span>
                    )}
                    {option.statDeltas.prep !== undefined && (
                      <span className={option.statDeltas.prep >= 0 ? 'text-sky-400' : 'text-rose-400'}>
                        {option.statDeltas.prep >= 0 ? '+' : ''}{option.statDeltas.prep}% Prep
                      </span>
                    )}
                    {option.statDeltas.morale !== undefined && (
                      <span className={option.statDeltas.morale >= 0 ? 'text-emerald-400' : 'text-slate-400'}>
                        {option.statDeltas.morale >= 0 ? '+' : ''}{option.statDeltas.morale} Morale
                      </span>
                    )}
                    {option.statDeltas.cash !== undefined && (
                      <span className={option.statDeltas.cash >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                        {option.statDeltas.cash >= 0 ? '+' : ''}GH₵{Math.abs(option.statDeltas.cash)}
                      </span>
                    )}
                    {cannotAfford && (
                      <span className="text-rose-400 font-semibold">
                        (Requires GH₵{requiresCash})
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
