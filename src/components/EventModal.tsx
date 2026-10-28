import React from 'react';
import { LifeEvent, EventOption, Character } from '../types/game';
import { sounds } from '../utils/sound';
import { AlertCircle, Sparkles, ShieldAlert, Award } from 'lucide-react';

interface EventModalProps {
  event: LifeEvent;
  character: Character;
  onSelectOption: (option: EventOption) => void;
}

export const EventModal: React.FC<EventModalProps> = ({ event, character, onSelectOption }) => {
  const currencySymbol = character.city === 'accra' ? 'GH₵' : '₦';

  const getCategoryIcon = () => {
    switch (event.category) {
      case 'crisis':
        return <ShieldAlert className="w-5 h-5 text-rose-400" />;
      case 'luck':
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      case 'cultural':
      case 'street':
        return <Award className="w-5 h-5 text-emerald-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950/70 border-b border-slate-800 flex items-center gap-3">
          {getCategoryIcon()}
          <div>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              {event.category} Encounter · {character.city === 'accra' ? 'Accra' : 'Lagos'}
            </span>
            <h3 className="text-lg font-bold text-white font-display leading-tight">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Story Description */}
        <div className="p-6">
          <p className="text-sm text-slate-200 leading-relaxed mb-6 font-medium bg-slate-800/40 p-4 rounded-xl border border-slate-800">
            {event.description}
          </p>

          {/* Options */}
          <div className="space-y-3">
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">
              How do you respond?
            </span>
            {event.options.map((option, idx) => {
              const requiresCash = option.requires?.cash;
              const cannotAfford = requiresCash !== undefined && character.cash < requiresCash;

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
                      : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 hover:border-amber-500/50 text-slate-100 hover:shadow-md'
                  }`}
                >
                  <span className="font-semibold text-sm text-white">
                    {idx + 1}. {option.text}
                  </span>

                  {/* Impact preview */}
                  <div className="flex flex-wrap gap-2 text-[11px] mt-1 text-slate-400">
                    {option.statChanges.cash !== undefined && (
                      <span className={option.statChanges.cash >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                        {option.statChanges.cash >= 0 ? '+' : ''}{currencySymbol}{Math.abs(option.statChanges.cash).toLocaleString()} Cash
                      </span>
                    )}
                    {option.statChanges.cred !== undefined && (
                      <span className={option.statChanges.cred >= 0 ? 'text-amber-400' : 'text-slate-400'}>
                        {option.statChanges.cred >= 0 ? '+' : ''}{option.statChanges.cred} Cred
                      </span>
                    )}
                    {option.statChanges.happiness !== undefined && (
                      <span className={option.statChanges.happiness >= 0 ? 'text-sky-400' : 'text-slate-400'}>
                        {option.statChanges.happiness >= 0 ? '+' : ''}{option.statChanges.happiness} Happiness
                      </span>
                    )}
                    {cannotAfford && (
                      <span className="text-rose-400 font-semibold">
                        (Requires {currencySymbol}{requiresCash?.toLocaleString()})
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
