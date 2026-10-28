import React from 'react';
import { Student, Programme } from '../types/ucc';
import { sounds } from '../utils/sound';
import { BookOpen, GraduationCap, CheckCircle2, AlertOctagon, HelpCircle, Flame } from 'lucide-react';

interface UCCAcademicsTabProps {
  student: Student;
  programme: Programme;
  onOpenQuiz: () => void;
  onStudySession: (type: 'lecture' | 'tdb' | 'group' | 'apor') => void;
}

export const UCCAcademicsTab: React.FC<UCCAcademicsTabProps> = ({
  student,
  programme,
  onOpenQuiz,
  onStudySession
}) => {
  return (
    <div className="space-y-6">
      {/* Quiz Call to Action Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block mb-1">
            Faculty Examination Board
          </span>
          <h3 className="text-xl font-bold text-white font-display">
            Take Unannounced Faculty Quiz
          </h3>
          <p className="text-xs text-slate-300 mt-1 max-w-lg leading-relaxed">
            Test your knowledge under the ticking clock of FELT LT1! Scored out of 100% and directly impacts your cumulative CGPA.
          </p>
        </div>
        <button
          onClick={() => {
            sounds.playClick();
            onOpenQuiz();
          }}
          className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors shrink-0"
        >
          Enter Exam Hall Now
        </button>
      </div>

      {/* Academic Action Cards */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-white font-display mb-1">
          Study Regimen &amp; Academic Hustle
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Invest stamina and time to build preparation before mid-semester tests.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Lecture */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <GraduationCap className="w-5 h-5 text-amber-400" />
                <h4 className="text-sm font-bold text-white">Attend 2-Hour Lecture</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Sit in the front row of FELT, take clean notes, and pay attention to lecture hints.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                -15 Energy · <strong className="text-sky-400">+12% Prep</strong>
              </span>
              <button
                onClick={() => onStudySession('lecture')}
                disabled={student.energy < 15}
                className="px-3.5 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Attend
              </button>
            </div>
          </div>

          {/* Sam Jonah TDB */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <BookOpen className="w-5 h-5 text-sky-400" />
                <h4 className="text-sm font-bold text-white">Sam Jonah Library TDB</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                All-night Till Day Break study on the 3rd floor. Maximum silence and deep revision.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                -35 Energy · <strong className="text-sky-400">+30% Prep</strong>
              </span>
              <button
                onClick={() => onStudySession('tdb')}
                disabled={student.energy < 35}
                className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Start TDB
              </button>
            </div>
          </div>

          {/* Group Discussion */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Flame className="w-5 h-5 text-rose-400" />
                <h4 className="text-sm font-bold text-white">Hostel Study Group Session</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Solve past examination questions together with coursemates and debate answers.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                -20 Energy · <strong className="text-sky-400">+18% Prep</strong>
              </span>
              <button
                onClick={() => onStudySession('group')}
                disabled={student.energy < 20}
                className="px-3.5 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Join Group
              </button>
            </div>
          </div>

          {/* Verified Apor */}
          <div className="p-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/70 rounded-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h4 className="text-sm font-bold text-white">Purchase Master Apor Notes</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Certified revision booklet and solved exam pamphlets from Department TA.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                GH₵25 · <strong className="text-sky-400">+25% Prep</strong>
              </span>
              <button
                onClick={() => onStudySession('apor')}
                disabled={student.cash < 25}
                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-semibold text-xs rounded-lg transition-colors"
              >
                Buy Apor
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Standing & Milestones */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-white font-display mb-4">
          Degree Classification Standards (UCC Academic Board)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-amber-400 font-bold block mb-1">First Class</span>
            <span className="font-mono text-slate-300">CGPA 3.60 – 4.00</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-emerald-400 font-bold block mb-1">Second Class Upper</span>
            <span className="font-mono text-slate-300">CGPA 3.00 – 3.59</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-sky-400 font-bold block mb-1">Second Class Lower</span>
            <span className="font-mono text-slate-300">CGPA 2.50 – 2.99</span>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-rose-400 font-bold block mb-1">Probation / Resit</span>
            <span className="font-mono text-slate-300">CGPA Below 2.00</span>
          </div>
        </div>
      </div>
    </div>
  );
};
