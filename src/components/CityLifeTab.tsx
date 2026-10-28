import React from 'react';
import { Character } from '../types/game';
import { sounds } from '../utils/sound';
import { Utensils, Heart, Smile, Sparkles, BookOpen, Users, Dumbbell } from 'lucide-react';

interface CityLifeTabProps {
  character: Character;
  onPerformActivity: (
    title: string,
    statChanges: {
      cash?: number;
      health?: number;
      energy?: number;
      happiness?: number;
      cred?: number;
      smarts?: number;
    },
    message: string
  ) => void;
}

export const CityLifeTab: React.FC<CityLifeTabProps> = ({ character, onPerformActivity }) => {
  const currencySymbol = character.city === 'accra' ? 'GH₵' : '₦';

  const foodItems = character.city === 'accra'
    ? [
        {
          name: 'Auntie Muni Style Waakye Supreme',
          subtitle: 'With tender wele, beef, boiled egg, spaghetti, gari & black shito',
          cost: 45,
          health: 12,
          happiness: 15,
          energy: 10,
          emoji: '🍛'
        },
        {
          name: 'Hot Ga Kenkey & Fried Red Fish',
          subtitle: 'Steaming fermented corn dumpling with ground green/black pepper & onions',
          cost: 30,
          health: 15,
          happiness: 10,
          energy: 15,
          emoji: '🐟'
        },
        {
          name: 'Kelewele & Roasted Groundnuts',
          subtitle: 'Spicy fried ripe plantain cubes sprinkled with ginger and chili pepper',
          cost: 20,
          health: 5,
          happiness: 12,
          energy: 8,
          emoji: '🍌'
        },
        {
          name: 'Chop Bar Fufu & Light Goat Soup',
          subtitle: 'Pounded cassava & plantain bathed in aromatic goat soup with garden eggs',
          cost: 60,
          health: 18,
          happiness: 20,
          energy: 12,
          emoji: '🍲'
        }
      ]
    : [
        {
          name: 'Amala Shitta / Olaiya Supreme Joint',
          subtitle: 'Black yam flour with gbegiri, ewedu, assorted goat meat & cow leg',
          cost: 4500,
          health: 15,
          happiness: 20,
          energy: 12,
          emoji: '🍲'
        },
        {
          name: 'Glover Road Spicy Beef Suya',
          subtitle: 'Charcoal-grilled thin beef skewers tossed with yaji spice, onions & cabbage',
          cost: 3500,
          health: 10,
          happiness: 15,
          energy: 8,
          emoji: '🥩'
        },
        {
          name: 'Owambe Party Jollof & Dodo',
          subtitle: 'Firewood smoky jollof rice served with fried sweet plantain & peppered chicken',
          cost: 4000,
          health: 12,
          happiness: 18,
          energy: 10,
          emoji: '🍛'
        },
        {
          name: 'Roasted Boli & Groundnuts',
          subtitle: 'Street roadside roasted whole plantain with crunchy salted peanuts',
          cost: 1500,
          health: 6,
          happiness: 10,
          energy: 10,
          emoji: '🍌'
        }
      ];

  const activities = [
    {
      title: character.city === 'accra' ? 'Bukom Boxing Gym Workout' : 'Surulere Fitness / Boxing Gym',
      description: 'Train with champions, build stamina, and gain respect on the streets.',
      cost: character.city === 'accra' ? 50 : 5000,
      delta: { health: 15, energy: -20, cred: 8, happiness: 10 },
      icon: <Dumbbell className="w-5 h-5 text-emerald-400" />
    },
    {
      title: 'Sunday Service / Friday Mosque Prayers',
      description: 'Give thanksgiving, pray for divine breakthrough, and connect with community elders.',
      cost: character.city === 'accra' ? 40 : 4000,
      delta: { happiness: 15, cred: 10, health: 5 },
      icon: <Sparkles className="w-5 h-5 text-amber-400" />
    },
    {
      title: character.city === 'accra' ? 'Osu Oxford Street Nightout' : 'Lekki Phase 1 Rooftop Lounge',
      description: 'Dress sharp, listen to live Afrobeats DJs, and network with socialites.',
      cost: character.city === 'accra' ? 350 : 35000,
      delta: { happiness: 25, cred: 15, energy: -15 },
      icon: <Users className="w-5 h-5 text-sky-400" />
    },
    {
      title: 'Self-Study & Tech Bootcamp Session',
      description: 'Watch video tutorials, build coding projects, and prepare for international opportunities.',
      cost: character.city === 'accra' ? 25 : 2500,
      delta: { smarts: 12, energy: -15, happiness: 5 },
      icon: <BookOpen className="w-5 h-5 text-purple-400" />
    },
    {
      title: 'Send Remittance Home to Village/Parents',
      description: 'Bless the elders with love and financial support. Earn deep family respect.',
      cost: character.city === 'accra' ? 200 : 20000,
      delta: { happiness: 20, cred: 12 },
      icon: <Heart className="w-5 h-5 text-rose-400" />
    }
  ];

  return (
    <div className="space-y-6">
      {/* Food Culture Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <Utensils className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white font-display">
            {character.city === 'accra' ? 'Accra Chop Bars & Street Food' : 'Lagos Bukas & Street Delicacies'}
          </h3>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Refuel your body and spirit with authentic local gastronomy.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {foodItems.map((item, idx) => {
            const canAfford = character.cash >= item.cost;
            return (
              <div
                key={idx}
                className="p-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/80 rounded-xl flex items-start justify-between gap-3 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl shrink-0 mt-0.5">{item.emoji}</span>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-snug">{item.name}</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">{item.subtitle}</p>
                    <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400">
                      <span className="text-emerald-400 font-semibold">+{item.health} HP</span>
                      <span>·</span>
                      <span className="text-sky-400 font-semibold">+{item.happiness} Joy</span>
                      <span>·</span>
                      <span className="text-amber-400 font-semibold">+{item.energy} Energy</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sounds.playCash();
                    onPerformActivity(
                      `Ate ${item.name}`,
                      {
                        cash: -item.cost,
                        health: item.health,
                        happiness: item.happiness,
                        energy: item.energy
                      },
                      `Delicious meal! Energy and health replenished.`
                    );
                  }}
                  disabled={!canAfford}
                  className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 font-bold text-xs rounded-lg whitespace-nowrap shrink-0 transition-colors shadow-sm"
                >
                  {currencySymbol}{item.cost.toLocaleString()}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Social & Lifestyle Activities */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-white font-display mb-1">
          City Activities, Faith &amp; Recreation
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Invest in health, network with peers, or seek spiritual guidance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activities.map((act, idx) => {
            const canAfford = character.cash >= act.cost;
            const hasEnergy = (act.delta.energy || 0) < 0 ? character.energy >= Math.abs(act.delta.energy || 0) : true;
            const canDo = canAfford && hasEnergy;

            return (
              <div
                key={idx}
                className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 shrink-0">
                    {act.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{act.title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{act.description}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="font-mono text-emerald-400 font-semibold">
                      {currencySymbol}{act.cost.toLocaleString()}
                    </span>
                    {act.delta.energy && (
                      <span className="font-mono text-amber-400 font-semibold">
                        {act.delta.energy} Energy
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      sounds.playClick();
                      onPerformActivity(
                        act.title,
                        {
                          cash: -act.cost,
                          ...act.delta
                        },
                        `Participated in ${act.title}. Status updated!`
                      );
                    }}
                    disabled={!canDo}
                    className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white font-semibold rounded-lg transition-colors"
                  >
                    Engage
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
