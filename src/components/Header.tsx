import React from 'react';
import { Character, City } from '../types/game';
import { sounds } from '../utils/sound';
import { Volume2, VolumeX, Calendar, Sparkles } from 'lucide-react';

interface HeaderProps {
  character: Character;
  onAdvanceMonth: () => void;
  onOpenSlang: () => void;
  onSwitchCity: (city: City) => void;
}

export const Header: React.FC<HeaderProps> = ({
  character,
  onAdvanceMonth,
  onOpenSlang,
  onSwitchCity
}) => {
  const [muted, setMuted] = React.useState(false);
  const currencySymbol = character.city === 'accra' ? 'GH₵' : '₦';
  const cityName = character.city === 'accra' ? 'Accra, GH 🇬🇭' : 'Lagos, NG 🇳🇬';

  const toggleMute = () => {
    sounds.enabled = !sounds.enabled;
    setMuted(!sounds.enabled);
    if (sounds.enabled) {
      sounds.playClick();
    }
  };

  const getMonthName = (m: number) => {
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    return months[(m - 1) % 12];
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xl font-extrabold tracking-tight font-display text-white whitespace-nowrap">
            {character.city === 'accra' ? 'Accra Life' : 'Lagos Life'}
          </span>
          <span className="hidden sm:inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 whitespace-nowrap">
            {cityName}
          </span>
        </div>

        {/* Zone 2: Character Status Indicators */}
        <div className="hidden lg:flex items-center gap-6 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-medium text-slate-200">
              {getMonthName(character.month)} {character.year} (Age {character.age})
            </span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-slate-400">Cash:</span>
            <span className="font-mono font-bold text-emerald-400">
              {currencySymbol}{character.cash.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-slate-400">Bank:</span>
            <span className="font-mono text-slate-200">
              {currencySymbol}{character.bankSavings.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-slate-400">Cred:</span>
            <span className="font-mono text-amber-400 font-semibold">{character.streetCred}/100</span>
          </div>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-slate-400">Health:</span>
            <span className={`font-mono font-semibold ${character.health > 40 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {character.health}%
            </span>
          </div>

          <button
            onClick={onOpenSlang}
            className="text-xs text-slate-400 hover:text-amber-300 transition-colors whitespace-nowrap flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Slang Dictionary
          </button>
        </div>

        {/* Zone 3: Primary Action & Audio */}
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
              onAdvanceMonth();
            }}
            disabled={character.isGameOver}
            className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 rounded-lg shadow-sm transition-colors whitespace-nowrap flex items-center gap-1.5 disabled:opacity-40"
          >
            <span>Advance Time</span>
            <span className="text-[11px] opacity-75">▶</span>
          </button>
        </div>
      </div>
    </header>
  );
};
