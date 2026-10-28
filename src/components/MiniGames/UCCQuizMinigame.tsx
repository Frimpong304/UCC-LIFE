import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/sound';
import { Award, Timer, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface UCCQuizMinigameProps {
  programmeName: string;
  onFinish: (scorePercent: number, cgpaDelta: number) => void;
  onClose: () => void;
}

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUESTION_BANK: Question[] = [
  {
    question: 'What is the revered motto and nickname of Casely Hayford Hall (Casford) at UCC?',
    options: [
      'Gentlemen by Nature, Proud by Tradition (The Gentlemen)',
      'Suum Quique (The Sailors)',
      'Nyamebekyere (The Pacesetters)',
      'Forward Ever, Backward Never'
    ],
    correctIndex: 0,
    explanation: 'Casford Hall is famously known as "The Gentlemen" and the only traditional all-male hall at UCC.'
  },
  {
    question: 'Where is the legendary central university library named after Sir Sam Jonah located?',
    options: [
      'New Site (South Campus)',
      'Old Site (North Campus)',
      'Kakum National Park',
      'Elmina Junction'
    ],
    correctIndex: 0,
    explanation: 'The ultra-modern Sam Jonah Library is situated at New Site (South Campus), serving thousands of students 24/7.'
  },
  {
    question: 'In UCC student slang, what does the abbreviation "TDB" stand for?',
    options: [
      'Till Day Break (all-night non-stop study session)',
      'Teaching Department Board',
      'The Daily Breakfast',
      'Total Degree Breakdown'
    ],
    correctIndex: 0,
    explanation: '"TDB" is the sacred ritual of studying from dusk till dawn without sleeping, especially before mid-sem exams.'
  },
  {
    question: 'What is the premier yellow three-wheeled motorized transport used by UCC students called?',
    options: [
      'Pragya',
      'Danfo',
      'Keke Marwa',
      'Okada'
    ],
    correctIndex: 0,
    explanation: 'Pragya is the beloved tricycle taxi carrying students across Amamoma, Kwaprow, Old Site, and New Site.'
  },
  {
    question: 'Which popular campus dish is widely hailed as the ultimate academic survival food across Cape Coast?',
    options: [
      'Gob3 (Gari and beans with fried ripe plantain and red palm oil)',
      'Pizza and milkshake',
      'Spring rolls and samosas',
      'Sushi rolls'
    ],
    correctIndex: 0,
    explanation: 'Gob3 from Science gate or Science market is the nutritious, budget-friendly powerhouse of Ghanaian university students!'
  },
  {
    question: 'What minimum Cumulative Grade Point Average (CGPA) is officially required for First Class Honours at UCC?',
    options: [
      '3.60 to 4.00',
      '3.00 to 3.59',
      '2.50 to 2.99',
      '2.00 to 2.49'
    ],
    correctIndex: 0,
    explanation: 'A CGPA of 3.60 to 4.00 awards the highest academic accolade of First Class Honours.'
  }
];

export const UCCQuizMinigame: React.FC<UCCQuizMinigameProps> = ({
  programmeName,
  onFinish,
  onClose
}) => {
  const [selectedQuestions] = useState(() => {
    // Pick 4 random questions from bank
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4);
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (isAnswered || isFinished) return;

    if (timeLeft <= 0) {
      handleTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, isFinished]);

  const handleTimeout = () => {
    sounds.playAlert();
    setIsAnswered(true);
    setSelectedOption(-1); // timed out
  };

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === selectedQuestions[currentIndex].correctIndex;
    if (isCorrect) {
      sounds.playCash();
      setCorrectCount((c) => c + 1);
    } else {
      sounds.playAlert();
    }
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentIndex + 1 < selectedQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setTimeLeft(15);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      sounds.playFanfare();
    }
  };

  const currentQ = selectedQuestions[currentIndex];
  const scorePercent = Math.round((correctCount / selectedQuestions.length) * 100);
  const cgpaDelta = Number(((scorePercent - 60) * 0.003).toFixed(2));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div>
            <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block">
              CELT / FELT Continuous Assessment
            </span>
            <h3 className="text-lg font-bold text-white font-display">
              {programmeName} Pop Quiz
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white px-2 py-1 text-sm font-medium"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        {!isFinished ? (
          <div className="p-6">
            {/* HUD */}
            <div className="flex items-center justify-between text-xs mb-4">
              <span className="text-slate-400 font-medium">
                Question {currentIndex + 1} of {selectedQuestions.length}
              </span>
              <div className="flex items-center gap-1.5 font-mono font-bold text-amber-400">
                <Timer className="w-4 h-4" />
                <span className={timeLeft <= 5 ? 'text-rose-400 animate-pulse' : ''}>
                  {timeLeft}s
                </span>
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 mb-4">
              <h4 className="text-sm font-semibold text-white leading-relaxed">
                {currentQ.question}
              </h4>
            </div>

            {/* Options */}
            <div className="space-y-2 mb-4">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'bg-slate-800/50 hover:bg-slate-800 border-slate-700 text-slate-200';

                if (isAnswered) {
                  if (idx === currentQ.correctIndex) {
                    btnStyle = 'bg-emerald-950/60 border-emerald-600 text-emerald-200 font-semibold';
                  } else if (idx === selectedOption) {
                    btnStyle = 'bg-rose-950/60 border-rose-600 text-rose-200';
                  } else {
                    btnStyle = 'bg-slate-800/20 border-slate-800 text-slate-500 opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelect(idx)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between gap-2 ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && idx === currentQ.correctIndex && (
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                    {isAnswered && idx === selectedOption && idx !== currentQ.correctIndex && (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation when answered */}
            {isAnswered && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-300 mb-4 animate-in fade-in">
                <span className="font-bold text-amber-400 block mb-0.5">Faculty Feedback:</span>
                {currentQ.explanation}
              </div>
            )}

            {isAnswered && (
              <button
                onClick={handleNext}
                className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs transition-colors shadow-sm"
              >
                {currentIndex + 1 < selectedQuestions.length ? 'Next Question →' : 'View Final Grade'}
              </button>
            )}
          </div>
        ) : (
          <div className="p-6 text-center">
            <Award className="w-14 h-14 text-amber-400 mx-auto mb-3" />
            <h4 className="text-xl font-bold text-white mb-1 font-display">
              Quiz Script Graded!
            </h4>
            <p className="text-xs text-slate-400 mb-6">
              Department of Continuous Assessment has officially recorded your marks.
            </p>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 max-w-xs mx-auto mb-6 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Score:</span>
                <span className="font-bold text-emerald-400 font-mono text-sm">
                  {scorePercent}% ({correctCount}/{selectedQuestions.length})
                </span>
              </div>
              <div className="flex justify-between py-1 pt-2">
                <span className="text-slate-400">CGPA Impact:</span>
                <span
                  className={`font-bold font-mono text-sm ${
                    cgpaDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {cgpaDelta >= 0 ? '+' : ''}{cgpaDelta}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onFinish(scorePercent, cgpaDelta);
                onClose();
              }}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md transition-colors"
            >
              Collect Script &amp; Continue Semester
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
