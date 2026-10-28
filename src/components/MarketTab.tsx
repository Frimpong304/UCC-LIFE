import React, { useState } from 'react';
import { Character, Asset, AssetType } from '../types/game';
import { ASSETS } from '../data/gameData';
import { sounds } from '../utils/sound';
import {
  Smartphone,
  Laptop,
  Zap,
  Sun,
  Bike,
  Car,
  Landmark,
  Home,
  Store,
  Utensils,
  Music,
  Check,
  ShieldCheck
} from 'lucide-react';

interface MarketTabProps {
  character: Character;
  onBuyAsset: (asset: Asset) => void;
  onOpenHaggling: () => void;
}

export const MarketTab: React.FC<MarketTabProps> = ({
  character,
  onBuyAsset,
  onOpenHaggling
}) => {
  const [activeCategory, setActiveCategory] = useState<AssetType | 'all'>('all');
  const currencySymbol = character.city === 'accra' ? 'GH₵' : '₦';

  const getAssetIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-sky-400" />;
      case 'Laptop':
        return <Laptop className="w-5 h-5 text-indigo-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-amber-300" />;
      case 'Bike':
        return <Bike className="w-5 h-5 text-orange-400" />;
      case 'Car':
        return <Car className="w-5 h-5 text-emerald-400" />;
      case 'Landmark':
        return <Landmark className="w-5 h-5 text-rose-400" />;
      case 'Home':
        return <Home className="w-5 h-5 text-purple-400" />;
      case 'Store':
        return <Store className="w-5 h-5 text-teal-400" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5 text-yellow-400" />;
      case 'Music':
        return <Music className="w-5 h-5 text-pink-400" />;
      default:
        return <Home className="w-5 h-5 text-slate-400" />;
    }
  };

  const filteredAssets = ASSETS.filter((a) => {
    if (a.city && a.city !== character.city) return false;
    if (activeCategory === 'all') return true;
    return a.type === activeCategory;
  });

  const getCost = (asset: Asset) => {
    return character.city === 'accra' ? asset.cost.accra : asset.cost.lagos;
  };

  const getIncome = (asset: Asset) => {
    return character.city === 'accra' ? asset.passiveIncome.accra : asset.passiveIncome.lagos;
  };

  return (
    <div className="space-y-6">
      {/* Haggling Promo Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block mb-1">
            Street Market Special
          </span>
          <h3 className="text-xl font-bold text-white font-display">
            {character.city === 'accra' ? 'Makola Market Shopping Run' : 'Balogun Market Shopping Run'}
          </h3>
          <p className="text-xs text-slate-300 mt-1 max-w-lg">
            Think you have elite bargaining tongue? Challenge Auntie in a 1-on-1 negotiation duel to win steep discounts and street respect!
          </p>
        </div>
        <button
          onClick={onOpenHaggling}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors shrink-0 whitespace-nowrap"
        >
          Enter Haggling Duel
        </button>
      </div>

      {/* Asset Marketplace */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              Commercial Assets, Power &amp; Real Estate
            </h3>
            <p className="text-xs text-slate-400">
              Acquire tools, blackout infrastructure, transport, and rental properties.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto">
            {(['all', 'tech', 'power', 'vehicle', 'property', 'business'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap capitalize ${
                  activeCategory === cat
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Assets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAssets.map((asset) => {
            const isOwned = character.ownedAssetIds.includes(asset.id);
            const cost = getCost(asset);
            const income = getIncome(asset);
            const canAfford = character.cash >= cost && !isOwned;

            return (
              <div
                key={asset.id}
                className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                  isOwned
                    ? 'bg-emerald-950/20 border-emerald-800/60'
                    : 'bg-slate-800/40 hover:bg-slate-800/70 border-slate-700/70'
                }`}
              >
                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 shrink-0">
                      {getAssetIcon(asset.iconName)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white leading-snug">{asset.name}</h4>
                      <span className="text-[11px] text-slate-400 block capitalize">
                        {asset.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {asset.description}
                  </p>

                  {/* Perks */}
                  <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 mb-4">
                    {asset.happinessBonus && (
                      <span className="text-sky-400 font-medium">+{asset.happinessBonus} Joy</span>
                    )}
                    {asset.credBonus && (
                      <span className="text-amber-400 font-medium">+{asset.credBonus} Cred</span>
                    )}
                    {asset.healthBonus && (
                      <span className="text-emerald-400 font-medium">+{asset.healthBonus} Health</span>
                    )}
                    {income > 0 && (
                      <span className="text-emerald-400 font-bold font-mono">
                        +{currencySymbol}{income.toLocaleString()}/mo passive
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-xs text-white">
                    {currencySymbol}{cost.toLocaleString()}
                  </span>

                  {isOwned ? (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Acquired
                    </span>
                  ) : (
                    <button
                      onClick={() => {
                        sounds.playCash();
                        onBuyAsset(asset);
                      }}
                      disabled={!canAfford}
                      className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 text-xs font-bold rounded-lg transition-colors shadow-sm"
                    >
                      Buy
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
