import React from 'react';
import { Student, Hall } from '../types/ucc';
import { UCC_FOOD_JOINTS } from '../data/uccData';
import { sounds } from '../utils/sound';
import { Utensils, Flame, Sparkles, Waves, Coins, Dumbbell, Compass } from 'lucide-react';

interface UCCCampusTabProps {
  student: Student;
  hall: Hall;
  onEatFood: (food: (typeof UCC_FOOD_JOINTS)[0]) => void;
  onOpenPragya: () => void;
  onCampusActivity: (
    title: string,
    cost: number,
    energyDelta: number,
    moraleDelta: number,
    credDelta: number,
    cashDelta?: number
  ) => void;
}

export const UCCCampusTab: React.FC<UCCCampusTabProps> = ({
  student,
  hall,
  onEatFood,
  onOpenPragya,
  onCampusActivity
}) => {
  return (
    <div className="space-y-6">
      {/* Pragya Minigame Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/40 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block mb-1">
            Cape Coast Campus Transport
          </span>
          <h3 className="text-xl font-bold text-white font-display">
            The Great UCC Pragya Dash
          </h3>
          <p className="text-xs text-slate-300 mt-1 max-w-lg leading-relaxed">
            Charter the famous yellow tricycle from Amamoma to Old Site. Dodge potholes and goats, pick up dropped lecture notes ("Apor"), and make it to the exam hall on time!
          </p>
        </div>
        <button
          onClick={() => {
            sounds.playClick();
            onOpenPragya();
          }}
          className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors shrink-0"
        >
          Take Pragya Ride
        </button>
      </div>

      {/* UCC Food Culture */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <Utensils className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white font-display">
            Campus Joints &amp; Student Canteen
          </h3>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Eat wholesome meals to restore energy and stamina.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {UCC_FOOD_JOINTS.map((food, idx) => {
            const canAfford = student.cash >= food.cost;
            return (
              <div
                key={idx}
                className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-3xl shrink-0">{food.emoji}</span>
                    <div>
                      <h4 className="text-sm font-bold text-white leading-snug">{food.name}</h4>
                      <span className="font-mono text-emerald-400 text-xs font-bold block mt-0.5">
                        GH₵{food.cost}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {food.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="text-amber-400">+{food.energyDelta}% Energy</span>
                  <button
                    onClick={() => onEatFood(food)}
                    disabled={!canAfford}
                    className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 font-bold text-xs rounded-lg transition-colors shadow-sm"
                  >
                    Buy &amp; Eat
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hall & Social Activities */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-white font-display mb-1">
          Hall Morale &amp; Student Life
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Build lasting camaraderie, earn campus fame, or find weekend peace.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Hall Morale */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Flame className="w-5 h-5 text-red-500" />
                <h4 className="text-sm font-bold text-white">
                  Join {hall.moniker} Jama &amp; Morale
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                March through the roundabout singing traditional morale anthems with hall brothers &amp; sisters!
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                -20 Energy · <strong className="text-red-400">+25 Hall Cred</strong>
              </span>
              <button
                onClick={() => onCampusActivity('Hall Morale Procession', 0, -20, 30, 25)}
                disabled={student.energy < 20}
                className="px-3.5 py-1.5 bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Sing Jama
              </button>
            </div>
          </div>

          {/* Campus Printing & Pastry Hustle */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Coins className="w-5 h-5 text-emerald-400" />
                <h4 className="text-sm font-bold text-white">Campus Side Hustle</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Print assignments for classmates in your hostel room or sell homemade meat pies.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                -20 Energy · <strong className="text-emerald-400">+GH₵85 Cash</strong>
              </span>
              <button
                onClick={() => onCampusActivity('Campus Printing Hustle', 0, -20, 5, 8, 85)}
                disabled={student.energy < 20}
                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Work
              </button>
            </div>
          </div>

          {/* Cape Coast Beach Trip */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Waves className="w-5 h-5 text-sky-400" />
                <h4 className="text-sm font-bold text-white">Cape Coast Castle Beach</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Watch the Atlantic ocean waves, enjoy sea breeze, and refresh your mind after quizzes.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                GH₵35 · <strong className="text-sky-400">+30 Morale</strong>
              </span>
              <button
                onClick={() => onCampusActivity('Cape Coast Castle Beach Trip', 35, -15, 30, 5)}
                disabled={student.cash < 35 || student.energy < 15}
                className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Visit Beach
              </button>
            </div>
          </div>

          {/* Sunday / Friday Service */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h4 className="text-sm font-bold text-white">Campus Fellowship / Friday Mosque</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Seek divine grace, pray for academic breakthrough, and fellowship with brothers &amp; sisters.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                GH₵10 Offering · <strong className="text-amber-400">+20 Morale</strong>
              </span>
              <button
                onClick={() => onCampusActivity('Campus Fellowship & Prayers', 10, -10, 20, 10)}
                disabled={student.cash < 10 || student.energy < 10}
                className="px-3.5 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Fellowship
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
