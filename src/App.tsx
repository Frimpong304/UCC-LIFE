import React, { useState } from 'react';
import { Student, UCCLifeEvent, UCCEventOption, Hall, Programme } from './types/ucc';
import { UCC_HALLS, UCC_PROGRAMMES, UCC_LIFE_EVENTS, UCC_FOOD_JOINTS } from './data/uccData';
import { UCCHeader } from './components/UCCHeader';
import { UCCCharacterCard } from './components/UCCCharacterCard';
import { UCCAcademicsTab } from './components/UCCAcademicsTab';
import { UCCCampusTab } from './components/UCCCampusTab';
import { UCCEventModal } from './components/UCCEventModal';
import { UCCGraduationModal } from './components/UCCGraduationModal';
import { UCCSlangModal } from './components/UCCSlangModal';
import { UCCCreator } from './components/UCCCreator';
import { UCCQuizMinigame } from './components/MiniGames/UCCQuizMinigame';
import { PragyaRush } from './components/MiniGames/PragyaRush';
import { sounds } from './utils/sound';
import { BookOpen, MapPin, Sparkles, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [student, setStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<'academics' | 'campus' | 'feed'>('academics');

  // Modals & Mini-game states
  const [activeEvent, setActiveEvent] = useState<UCCLifeEvent | null>(null);
  const [showQuizMinigame, setShowQuizMinigame] = useState(false);
  const [showPragyaMinigame, setShowPragyaMinigame] = useState(false);
  const [showSlangModal, setShowSlangModal] = useState(false);
  const [showGraduationModal, setShowGraduationModal] = useState(false);

  // If no student, show character creator
  if (!student) {
    return <UCCCreator onStartGame={(newStudent) => setStudent(newStudent)} />;
  }

  const currentHall: Hall = UCC_HALLS.find((h) => h.id === student.hallId) || UCC_HALLS[0];
  const currentProgramme: Programme = UCC_PROGRAMMES.find((p) => p.id === student.programmeId) || UCC_PROGRAMMES[0];

  // Helper to add logs
  const addLog = (
    message: string,
    category: 'academic' | 'campus' | 'financial' | 'social' | 'crisis',
    impact?: string
  ) => {
    setStudent((prev) => {
      if (!prev) return null;
      const newEntry = {
        id: `${Date.now()}-${Math.random()}`,
        level: prev.level,
        semester: prev.semester,
        week: prev.week,
        message,
        category,
        impact
      };
      return {
        ...prev,
        historyLogs: [newEntry, ...prev.historyLogs].slice(0, 50)
      };
    });
  };

  // Advance to next week
  const handleAdvanceWeek = () => {
    if (!student || student.isGraduated || student.isWithdrawn) return;

    let nextWeek = student.week + 1;
    let nextSemester = student.semester;
    let nextLevel = student.level;
    let isGrad = false;

    // Semester transition (14 weeks per semester)
    if (nextWeek > 14) {
      nextWeek = 1;
      if (nextSemester === 1) {
        nextSemester = 2;
        addLog(
          `Completed Semester 1! Moving to Semester 2 of Level ${student.level}. New courses registered.`,
          'academic'
        );
      } else {
        nextSemester = 1;
        if (nextLevel === 100) nextLevel = 200;
        else if (nextLevel === 200) nextLevel = 300;
        else if (nextLevel === 300) nextLevel = 400;
        else if (nextLevel === 400) {
          isGrad = true;
        }

        if (!isGrad) {
          addLog(
            `Promoted to Level ${nextLevel}! Welcome back to campus. Tuition fees and hall dues paid.`,
            'academic'
          );
        }
      }
    }

    if (isGrad) {
      setStudent((prev) => prev ? { ...prev, isGraduated: true } : null);
      setShowGraduationModal(true);
      sounds.playFanfare();
      return;
    }

    // Weekly allowances / living deductions
    const livingCost = 25; // Food, water, Pragya
    const momoAllowance = nextWeek % 4 === 1 ? 150 : 0; // Parents send MoMo every 4 weeks!

    let newCash = Math.max(0, student.cash - livingCost + momoAllowance);
    let newEnergy = Math.min(100, student.energy + 20); // Weekly rest recovery
    let newPrep = Math.max(10, student.academicPrep - 5); // Prep decays slightly without study

    if (momoAllowance > 0) {
      addLog(
        `Parents sent GH₵150 monthly upkeep via MTN Mobile Money! "Spend wisely and read your books."`,
        'financial',
        '+GH₵150'
      );
      sounds.playCash();
    }

    setStudent((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        week: nextWeek,
        semester: nextSemester,
        level: nextLevel,
        cash: newCash,
        energy: newEnergy,
        academicPrep: newPrep
      };
    });

    // Check if random campus event triggers
    if (Math.random() < 0.45 && UCC_LIFE_EVENTS.length > 0) {
      const randEvent = UCC_LIFE_EVENTS[Math.floor(Math.random() * UCC_LIFE_EVENTS.length)];
      setActiveEvent(randEvent);
    }
  };

  // Handle Event Option Pick
  const handleSelectEventOption = (option: UCCEventOption) => {
    if (!student || !activeEvent) return;

    const deltas = option.statDeltas;
    const newPrep = Math.min(100, Math.max(0, student.academicPrep + (deltas.prep || 0)));
    const newEnergy = Math.min(100, Math.max(0, student.energy + (deltas.energy || 0)));
    const newMorale = Math.min(100, Math.max(0, student.morale + (deltas.morale || 0)));
    const newCred = Math.min(100, Math.max(0, student.cred + (deltas.cred || 0)));
    const newCash = Math.max(0, student.cash + (deltas.cash || 0));
    const newCGPA = Math.min(4.0, Math.max(0.5, Number((student.cgpa + (deltas.cgpa || 0)).toFixed(2))));

    setStudent((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        academicPrep: newPrep,
        energy: newEnergy,
        morale: newMorale,
        cred: newCred,
        cash: newCash,
        cgpa: newCGPA,
        isWithdrawn: newCGPA < 1.5
      };
    });

    addLog(`${activeEvent.title}: ${option.outcome}`, 'campus');
    setActiveEvent(null);

    if (newCGPA < 1.5) {
      setShowGraduationModal(true);
    }
  };

  // Study Action
  const handleStudySession = (type: 'lecture' | 'tdb' | 'group' | 'apor') => {
    if (!student) return;

    if (type === 'lecture') {
      sounds.playClick();
      setStudent((prev) => prev ? {
        ...prev,
        energy: Math.max(0, prev.energy - 15),
        academicPrep: Math.min(100, prev.academicPrep + 12)
      } : null);
      addLog('Attended 2-hour lecture at FELT LT2. Notes updated!', 'academic', '+12% Prep');
    } else if (type === 'tdb') {
      sounds.playClick();
      setStudent((prev) => prev ? {
        ...prev,
        energy: Math.max(0, prev.energy - 35),
        academicPrep: Math.min(100, prev.academicPrep + 30),
        tdbSessions: prev.tdbSessions + 1
      } : null);
      addLog('Pulled an all-night TDB at Sam Jonah Library 3rd floor. Mind sharp, body exhausted.', 'academic', '+30% Prep');
    } else if (type === 'group') {
      sounds.playClick();
      setStudent((prev) => prev ? {
        ...prev,
        energy: Math.max(0, prev.energy - 20),
        academicPrep: Math.min(100, prev.academicPrep + 18),
        morale: Math.min(100, prev.morale + 10)
      } : null);
      addLog('Group study session with coursemates. Debated tricky past questions.', 'academic', '+18% Prep');
    } else if (type === 'apor') {
      sounds.playCash();
      setStudent((prev) => prev ? {
        ...prev,
        cash: prev.cash - 25,
        academicPrep: Math.min(100, prev.academicPrep + 25)
      } : null);
      addLog('Purchased certified revision apor pamphlet from Department TA.', 'academic', '+25% Prep');
    }
  };

  // Campus Activity
  const handleCampusActivity = (
    title: string,
    cost: number,
    energyDelta: number,
    moraleDelta: number,
    credDelta: number,
    cashDelta?: number
  ) => {
    if (!student) return;
    sounds.playClick();

    const netCashChange = (cashDelta || 0) - cost;
    setStudent((prev) => prev ? {
      ...prev,
      cash: Math.max(0, prev.cash + netCashChange),
      energy: Math.min(100, Math.max(0, prev.energy + energyDelta)),
      morale: Math.min(100, Math.max(0, prev.morale + moraleDelta)),
      cred: Math.min(100, Math.max(0, prev.cred + credDelta))
    } : null);

    addLog(`Participated in ${title}.`, 'campus');
  };

  // Eating food
  const handleEatFood = (food: (typeof UCC_FOOD_JOINTS)[0]) => {
    if (!student || student.cash < food.cost) {
      sounds.playAlert();
      return;
    }
    sounds.playCash();
    setStudent((prev) => prev ? {
      ...prev,
      cash: prev.cash - food.cost,
      energy: Math.min(100, prev.energy + food.energyDelta),
      morale: Math.min(100, prev.morale + food.moraleDelta)
    } : null);

    addLog(`Ate ${food.name}. Energy and morale refreshed!`, 'campus', `+${food.energyDelta}% Energy`);
  };

  // Quiz minigame finished
  const handleQuizFinish = (scorePercent: number, cgpaDelta: number) => {
    if (!student) return;
    const newCGPA = Math.min(4.0, Math.max(0.8, Number((student.cgpa + cgpaDelta).toFixed(2))));
    const passed = scorePercent >= 60;

    setStudent((prev) => prev ? {
      ...prev,
      cgpa: newCGPA,
      quizzesTaken: prev.quizzesTaken + 1,
      quizzesPassed: passed ? prev.quizzesPassed + 1 : prev.quizzesPassed,
      trailedCourses: !passed && scorePercent < 45 ? prev.trailedCourses + 1 : prev.trailedCourses,
      isWithdrawn: newCGPA < 1.5
    } : null);

    addLog(
      `Pop Quiz completed! Scored ${scorePercent}%. CGPA adjusted by ${cgpaDelta >= 0 ? '+' : ''}${cgpaDelta}.`,
      'academic',
      `${newCGPA.toFixed(2)} CGPA`
    );

    if (newCGPA < 1.5) {
      setShowGraduationModal(true);
    }
  };

  // Pragya minigame finished
  const handlePragyaFinish = (score: number, cashEarned: number, prepBonus: number) => {
    if (!student) return;
    setStudent((prev) => prev ? {
      ...prev,
      cash: prev.cash + cashEarned,
      academicPrep: Math.min(100, prev.academicPrep + prepBonus),
      cred: Math.min(100, prev.cred + 8)
    } : null);

    addLog(
      `Completed Pragya Dash from Amamoma to Old Site! Earned GH₵${cashEarned} and grabbed +${prepBonus}% apor notes!`,
      'campus'
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Top Header */}
      <UCCHeader
        student={student}
        currentHall={currentHall}
        onAdvanceWeek={handleAdvanceWeek}
        onOpenSlang={() => setShowSlangModal(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 space-y-6">
        {/* Character Overview Card */}
        <UCCCharacterCard
          student={student}
          hall={currentHall}
          programme={currentProgramme}
        />

        {/* Tab Navigation Controls */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('academics');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'academics'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Academics &amp; Quizzes</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('campus');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'campus'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Campus, Gob3 &amp; Hall Morale</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('feed');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'feed'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Semester Feed ({student.historyLogs.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'academics' && (
          <UCCAcademicsTab
            student={student}
            programme={currentProgramme}
            onOpenQuiz={() => setShowQuizMinigame(true)}
            onStudySession={handleStudySession}
          />
        )}

        {activeTab === 'campus' && (
          <UCCCampusTab
            student={student}
            hall={currentHall}
            onEatFood={handleEatFood}
            onOpenPragya={() => setShowPragyaMinigame(true)}
            onCampusActivity={handleCampusActivity}
          />
        )}

        {activeTab === 'feed' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-white font-display mb-1">
              Semester Academic &amp; Life Chronicle
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Official record of quizzes, lectures, hall activities, and milestones.
            </p>

            <div className="space-y-3 max-h-[500px] overflow-y-auto game-scroll pr-2">
              {student.historyLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 bg-slate-950/70 border border-slate-800/80 rounded-xl flex items-start justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mb-1">
                      <span>Level {log.level} · Sem {log.semester} · Wk {log.week}</span>
                      <span>·</span>
                      <span className="capitalize text-amber-400/80 font-sans">{log.category}</span>
                    </div>
                    <p className="text-slate-200 leading-relaxed font-medium">
                      {log.message}
                    </p>
                  </div>
                  {log.impact && (
                    <span className="shrink-0 text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300">
                      {log.impact}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modals & Minigames */}
      {activeEvent && (
        <UCCEventModal
          event={activeEvent}
          student={student}
          onSelectOption={handleSelectEventOption}
        />
      )}

      {showQuizMinigame && (
        <UCCQuizMinigame
          programmeName={currentProgramme.name}
          onFinish={handleQuizFinish}
          onClose={() => setShowQuizMinigame(false)}
        />
      )}

      {showPragyaMinigame && (
        <PragyaRush
          onFinish={handlePragyaFinish}
          onClose={() => setShowPragyaMinigame(false)}
        />
      )}

      {showSlangModal && (
        <UCCSlangModal onClose={() => setShowSlangModal(false)} />
      )}

      {showGraduationModal && (
        <UCCGraduationModal
          student={student}
          hall={currentHall}
          programme={currentProgramme}
          onRestart={() => {
            setStudent(null);
            setShowGraduationModal(false);
          }}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/40 py-4 px-6 text-center text-xs text-slate-400">
        <p className="font-medium text-slate-300">
          UCC Life · The University of Competitive Choice Simulator
        </p>
        <p className="text-[11px] text-amber-400 mt-0.5">
          Conceived &amp; Developed by Paul Kissi Frimpong
        </p>
      </footer>
    </div>
  );
}
