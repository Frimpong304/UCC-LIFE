import React, { useState } from 'react';
import { City } from '../../types/game';
import { sounds } from '../../utils/sound';
import { Plane, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

interface EmbassyInterviewProps {
  city: City;
  onFinish: (approved: boolean, credGained: number) => void;
  onClose: () => void;
}

interface Question {
  prompt: string;
  options: {
    text: string;
    score: number;
    feedback: string;
  }[];
}

export const EmbassyInterview: React.FC<EmbassyInterviewProps> = ({ city, onFinish, onClose }) => {
  const embassyLocation = city === 'accra' ? 'US Embassy, Cantonments (Accra)' : 'US Consulate, Victoria Island (Lagos)';

  const questions: Question[] = [
    {
      prompt: 'Consular Officer: "Good morning. What is the explicit purpose of your visit to the United States?"',
      options: [
        {
          text: '"Attending the global developer conference in San Francisco for 10 days to present our West African fintech research."',
          score: 30,
          feedback: 'Officer nods and reviews your invitation letter and presentation schedule.'
        },
        {
          text: '"Just visiting my cousins in Atlanta, chilling at strip malls, maybe looking for any small work on the side."',
          score: -30,
          feedback: 'Officer’s eyes widen. "Looking for small work? Instant unauthorized labor suspicion."'
        },
        {
          text: '"Chale / Oga, life is hard here! I want to experience American freedom and breathe fresh air."',
          score: -20,
          feedback: 'Officer sighs: "Nice aspiration, but not an admissible travel category under INA 214(b)."'
        }
      ]
    },
    {
      prompt: 'Consular Officer: "Who is financing this trip, and can you demonstrate sufficient personal financial ties to return?"',
      options: [
        {
          text: '"I am fully self-funding from my verified salary account and corporate dividends, with return tickets booked."',
          score: 35,
          feedback: 'Officer clicks keyboard rapidly, examining bank audit trails.'
        },
        {
          text: '"A sponsor on Telegram gave me 10 million to put in my account yesterday."',
          score: -40,
          feedback: 'Officer flags sudden unverified account spikes. Red flag for fraudulent float.'
        },
        {
          text: '"My church congregation prayed and did a special collection for my passport."',
          score: 5,
          feedback: 'Officer smiles slightly at the faith, but requests proof of continuous employment.'
        }
      ]
    },
    {
      prompt: 'Consular Officer: "Why should I be convinced that you will return to Accra / Lagos once your visa expires?"',
      options: [
        {
          text: '"I run an active registered business, have immediate family, and manage two real estate projects currently under construction here."',
          score: 35,
          feedback: 'Officer reviews property survey papers and business registration certificates.'
        },
        {
          text: '"Honestly, if things are sweet in Texas, why would anyone willingly come back to dumsor and traffic?"',
          score: -50,
          feedback: 'Officer immediately stamps 214(b) rejection. Unadulterated honesty meets instant denial.'
        },
        {
          text: '"I promise on my grandmother’s grave that I will take the flight back."',
          score: 0,
          feedback: 'Officer looks unpersuaded: "We require documentary proof of strong social and economic ties."'
        }
      ]
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedFeedback, setSelectedFeedback] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelect = (score: number, feedback: string) => {
    sounds.playClick();
    setSelectedFeedback(feedback);
    const newTotal = totalScore + score;
    setTotalScore(newTotal);

    setTimeout(() => {
      setSelectedFeedback(null);
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((i) => i + 1);
      } else {
        setIsCompleted(true);
        if (newTotal >= 60) {
          sounds.playFanfare();
        } else {
          sounds.playAlert();
        }
      }
    }, 1500);
  };

  const isApproved = totalScore >= 60;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-sky-400" />
            <div>
              <h3 className="text-lg font-bold text-white font-display">
                Embassy Consular Window
              </h3>
              <p className="text-xs text-slate-400">{embassyLocation}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white px-2 py-1 text-sm font-medium"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col justify-center">
          {!isCompleted ? (
            <div>
              {/* Question indicator */}
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                <span>Window 4 · Interview in Progress</span>
                <span className="font-mono text-sky-400 font-bold">
                  Question {currentIndex + 1} of {questions.length}
                </span>
              </div>

              {/* Consular Officer Prompt */}
              <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <span className="text-3xl shrink-0">👮🏼‍♂️</span>
                  <p className="text-sm font-medium text-slate-100 leading-relaxed">
                    {questions[currentIndex].prompt}
                  </p>
                </div>
              </div>

              {/* Feedback toast during answers */}
              {selectedFeedback && (
                <div className="p-3 bg-sky-950/70 border border-sky-800 rounded-lg text-xs text-sky-200 mb-4 animate-fade-in italic">
                  {selectedFeedback}
                </div>
              )}

              {/* Options */}
              <div className="space-y-2">
                {questions[currentIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    disabled={selectedFeedback !== null}
                    onClick={() => handleSelect(opt.score, opt.feedback)}
                    className="w-full p-3 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-sky-500/50 rounded-xl text-left text-xs text-slate-200 font-medium transition-all disabled:opacity-50"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              {isApproved ? (
                <>
                  <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-3" />
                  <h4 className="text-xl font-bold text-white mb-2 font-display">
                    "Your Visa Has Been Approved!"
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto mb-6 leading-relaxed">
                    The consular officer retained your passport for stamping! You have officially conquered the Japa hurdle. The diaspora awaits!
                  </p>
                </>
              ) : (
                <>
                  <XCircle className="w-14 h-14 text-rose-500 mx-auto mb-3" />
                  <h4 className="text-xl font-bold text-white mb-2 font-display">
                    Section 214(b) Refusal Notice
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto mb-6 leading-relaxed">
                    The officer handed back your passport with the dreaded blue/white paper slip: "We are unable to approve your visa today due to lack of demonstrated ties."
                  </p>
                </>
              )}

              <button
                onClick={() => {
                  onFinish(isApproved, isApproved ? 30 : -5);
                  onClose();
                }}
                className={`w-full py-3 text-white font-bold rounded-xl text-sm shadow-lg transition-colors ${
                  isApproved
                    ? 'bg-emerald-600 hover:bg-emerald-500'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                {isApproved ? 'Collect Passport & Celebrate!' : 'Return Home & Regroup'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
