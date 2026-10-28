import React, { useState } from 'react';
import { City } from '../../types/game';
import { sounds } from '../../utils/sound';
import { ShoppingBag, Heart, ArrowRight } from 'lucide-react';

interface HagglingGameProps {
  city: City;
  onFinish: (savingsEarned: number, streetCredBonus: number) => void;
  onClose: () => void;
}

export const HagglingGame: React.FC<HagglingGameProps> = ({ city, onFinish, onClose }) => {
  const currency = city === 'accra' ? 'GH₵' : '₦';
  const marketName = city === 'accra' ? 'Makola Market' : 'Balogun Market';
  const basePrice = city === 'accra' ? 450 : 45000;
  const targetPrice = city === 'accra' ? 220 : 22000;

  const [currentOffer, setCurrentOffer] = useState(basePrice);
  const [auntiePatience, setAuntiePatience] = useState(100);
  const [auntieMood, setAuntieMood] = useState<'neutral' | 'skeptical' | 'angry' | 'softened'>('neutral');
  const [dialogue, setDialogue] = useState(
    city === 'accra'
      ? 'Auntie says: "My handsome customer! Original grade-1 quality from abroad. GH₵450 last price!"'
      : 'Madam says: "Senior man! Authentic material, original quality. ₦45,000 and not a kobo less!"'
  );
  const [roundsLeft, setRoundsLeft] = useState(4);
  const [isResolved, setIsResolved] = useState(false);
  const [wonDeal, setWonDeal] = useState(false);

  const auntieAvatar = auntieMood === 'angry' ? '😤' : auntieMood === 'skeptical' ? '😒' : auntieMood === 'softened' ? '🥰' : '👵🏾';

  const applyTactic = (type: 'customer' | 'student' | 'comparison' | 'prayer' | 'walk_away') => {
    if (isResolved || roundsLeft <= 0) return;
    sounds.playClick();

    const newRounds = roundsLeft - 1;
    setRoundsLeft(newRounds);

    let priceDrop = 0;
    let patienceDelta = 0;
    let responseText = '';

    if (type === 'customer') {
      priceDrop = city === 'accra' ? 50 : 5000;
      patienceDelta = -10;
      setAuntieMood('neutral');
      responseText = city === 'accra'
        ? '"Hmm, because I like your face, I remove GH₵50. GH₵' + (currentOffer - priceDrop) + '!"'
        : '"Ah, you be my person true true. Take ₦' + (currentOffer - priceDrop).toLocaleString() + ' then!"';
    } else if (type === 'student') {
      priceDrop = city === 'accra' ? 70 : 7000;
      patienceDelta = -15;
      setAuntieMood('softened');
      responseText = city === 'accra'
        ? '"Aww, student life is hard! Okay, GH₵' + (currentOffer - priceDrop) + ', but tell your coursemates to buy from me!"'
        : '"You students like flex, but I pity your pockets. ₦' + (currentOffer - priceDrop).toLocaleString() + ' take am!"';
    } else if (type === 'comparison') {
      // High risk!
      if (Math.random() > 0.45) {
        priceDrop = city === 'accra' ? 85 : 8500;
        patienceDelta = -25;
        setAuntieMood('skeptical');
        responseText = city === 'accra'
          ? '"That other stall sells fake imitation! But okay, I match them: GH₵' + (currentOffer - priceDrop) + '!"'
          : '"Which stall? Those boys are counterfeiters! Take ₦' + (currentOffer - priceDrop).toLocaleString() + ' before I change mind!"';
      } else {
        priceDrop = 0;
        patienceDelta = -40;
        setAuntieMood('angry');
        responseText = city === 'accra'
          ? '"Ei! If their price is so cheap, go and buy from them na! Don’t come and insult my goods!"'
          : '"Comot here! You want to teach me my market? Better respect yourself!"';
        sounds.playAlert();
      }
    } else if (type === 'prayer') {
      priceDrop = city === 'accra' ? 40 : 4000;
      patienceDelta = 10; // increases patience!
      setAuntieMood('softened');
      responseText = city === 'accra'
        ? '"Amen! God bless you too my child. I discount to GH₵' + (currentOffer - priceDrop) + '!"'
        : '"Hallelujah! May money never finish in your hands. ₦' + (currentOffer - priceDrop).toLocaleString() + '!"';
    } else if (type === 'walk_away') {
      // The ultimate move: Fake walking away!
      if (auntiePatience > 30) {
        priceDrop = city === 'accra' ? 120 : 12000;
        patienceDelta = -20;
        setAuntieMood('softened');
        responseText = city === 'accra'
          ? '"Chale wait! Don’t walk away! Come back, come back! Okay take it for GH₵' + (currentOffer - priceDrop) + '!"'
          : '"Hey! Senior man, where you dey waka go? Return back! Take am for ₦' + (currentOffer - priceDrop).toLocaleString() + '!"';
        sounds.playFanfare();
      } else {
        priceDrop = 0;
        patienceDelta = -50;
        setAuntieMood('angry');
        responseText = city === 'accra'
          ? '"Go! Waka fast! The next customer will pay full price!"'
          : '"Safe journey! No be only you get money for Lagos!"';
        sounds.playAlert();
      }
    }

    const updatedPrice = Math.max(targetPrice, currentOffer - priceDrop);
    const updatedPatience = Math.max(0, Math.min(100, auntiePatience + patienceDelta));

    setCurrentOffer(updatedPrice);
    setAuntiePatience(updatedPatience);
    setDialogue(responseText);

    // Check end condition
    if (updatedPatience <= 0) {
      setIsResolved(true);
      setWonDeal(false);
      sounds.playAlert();
    } else if (updatedPrice <= targetPrice + (city === 'accra' ? 30 : 3000) || newRounds === 0) {
      setIsResolved(true);
      setWonDeal(true);
      sounds.playCash();
    }
  };

  const handleFinish = () => {
    if (wonDeal) {
      const savings = basePrice - currentOffer;
      onFinish(savings, 15);
    } else {
      onFinish(0, -5);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{auntieAvatar}</span>
            <div>
              <h3 className="text-lg font-bold text-white font-display">
                {marketName} Haggling Match
              </h3>
              <p className="text-xs text-slate-400">
                Auntie’s patience is your clock. Negotiate the best price!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white px-2 py-1 text-sm font-medium"
          >
            ✕
          </button>
        </div>

        {/* Meters */}
        <div className="grid grid-cols-3 gap-3 px-6 py-3 bg-slate-950 border-b border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block mb-1">Auntie's Patience</span>
            <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  auntiePatience > 60
                    ? 'bg-emerald-500'
                    : auntiePatience > 30
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${auntiePatience}%` }}
              />
            </div>
          </div>
          <div className="text-center">
            <span className="text-slate-400 block mb-1">Turns Left</span>
            <span className="font-mono font-bold text-white text-sm">{roundsLeft} rounds</span>
          </div>
          <div className="text-right">
            <span className="text-slate-400 block mb-1">Current Offer</span>
            <span className="font-mono font-bold text-emerald-400 text-sm">
              {currency}{currentOffer.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Auntie Dialogue Box */}
        <div className="p-6 bg-slate-900 flex-1 flex flex-col justify-center">
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4 relative mb-4">
            <div className="flex items-start gap-3">
              <span className="text-4xl shrink-0">{auntieAvatar}</span>
              <p className="text-sm font-medium text-amber-200/90 leading-relaxed italic">
                {dialogue}
              </p>
            </div>
          </div>

          {/* Result Banner */}
          {isResolved && (
            <div
              className={`p-4 rounded-xl border text-center mb-4 ${
                wonDeal
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200'
                  : 'bg-rose-950/60 border-rose-800 text-rose-200'
              }`}
            >
              <h4 className="text-base font-bold mb-1">
                {wonDeal ? 'Deal Struck Successfully!' : 'Haggling Failed!'}
              </h4>
              <p className="text-xs">
                {wonDeal
                  ? `You saved ${currency}${(basePrice - currentOffer).toLocaleString()} off original price! Street Cred boosted!`
                  : 'Auntie got fed up and refused to sell. Sapa strikes again.'}
              </p>
            </div>
          )}

          {/* Action Tactics */}
          {!isResolved ? (
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">
                Select Your Bargaining Move:
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => applyTactic('customer')}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 font-medium transition-colors"
                >
                  <span className="block font-semibold text-white">🤝 "I be Customer"</span>
                  Friendly familiar appeal
                </button>
                <button
                  onClick={() => applyTactic('student')}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 font-medium transition-colors"
                >
                  <span className="block font-semibold text-white">🎓 Student Plea</span>
                  Appeal for sympathy
                </button>
                <button
                  onClick={() => applyTactic('prayer')}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 font-medium transition-colors"
                >
                  <span className="block font-semibold text-white">🙏 Prayer &amp; Blessings</span>
                  Increases Auntie patience
                </button>
                <button
                  onClick={() => applyTactic('comparison')}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-left text-slate-200 font-medium transition-colors"
                >
                  <span className="block font-semibold text-amber-300">⚡ "Stall 4 is Cheaper"</span>
                  High risk, big discount
                </button>
              </div>
              <button
                onClick={() => applyTactic('walk_away')}
                className="w-full py-2.5 bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 text-amber-200 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>🚶 Turn Around &amp; Fake Walk Away (Ultimate Gambit)</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleFinish}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>{wonDeal ? 'Collect Goods & Return' : 'Leave Market'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
