import React from 'react';
import { Student, Hall, Programme } from '../types/ucc';
import { sounds } from '../utils/sound';
import { Award, GraduationCap, RotateCcw, Heart, Sparkles, AlertOctagon } from 'lucide-react';

interface UCCGraduationModalProps {
  student: Student;
  hall: Hall;
  programme: Programme;
  onRestart: () => void;
}

export const UCCGraduationModal: React.FC<UCCGraduationModalProps> = ({
  student,
  hall,
  programme,
  onRestart
}) => {
  const isWithdrawn = student.isWithdrawn || student.cgpa < 1.5;

  const getNationalServicePosting = () => {
    switch (programme.id) {
      case 'cs':
        return 'National Information Technology Agency (NITA) / Fintech Hub, Accra';
      case 'business':
        return 'Bank of Ghana / Ghana Revenue Authority, Regional Directorate';
      case 'nursing':
        return 'Cape Coast Teaching Hospital / 37 Military Hospital';
      case 'law':
        return 'Attorney General’s Department / Judicial Service of Ghana';
      case 'medlab':
        return 'Noguchi Memorial Institute for Medical Research, Legon';
      case 'education':
      default:
        return 'Mfantsipim School / Wesley Girls’ High School, Cape Coast';
    }
  };

  const graduationClass = student.cgpa >= 3.6
    ? 'First Class Honours'
    : student.cgpa >= 3.0
    ? 'Second Class Honours (Upper Division)'
    : student.cgpa >= 2.5
    ? 'Second Class Honours (Lower Division)'
    : student.cgpa >= 2.0
    ? 'Third Class Honours'
    : 'Pass';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Banner */}
        <div className="p-8 text-center bg-gradient-to-b from-amber-950/50 via-slate-900 to-slate-900 border-b border-slate-800">
          {!isWithdrawn ? (
            <>
              <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400 shadow-lg">
                <GraduationCap className="w-9 h-9" />
              </div>
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block mb-1">
                47th Congregation · University of Cape Coast
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                Congratulations, Scholar!
              </h2>
              <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
                By the authority of the University Council and the Academic Board, you have completed the rigorous requirements for the award of your degree!
              </p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400">
                <AlertOctagon className="w-9 h-9" />
              </div>
              <h2 className="text-2xl font-bold text-white font-display">
                Academic Withdrawal Notice
              </h2>
              <p className="text-xs text-rose-300 mt-1 max-w-md mx-auto leading-relaxed">
                Your Cumulative GPA fell below 1.50 after successive semesters of probation. The University of Cape Coast bids you farewell to regroup.
              </p>
            </>
          )}
        </div>

        {/* Credentials Breakdown */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Graduate Name</span>
                <span className="font-bold text-white text-sm">{student.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Hall of Affiliation</span>
                <span className="font-bold text-amber-300 text-sm">{hall.moniker}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Degree Conferred</span>
                <span className="font-bold text-white text-sm">{programme.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Final Cumulative GPA</span>
                <span className="font-mono font-black text-amber-400 text-lg leading-tight">
                  {student.cgpa.toFixed(2)} / 4.00
                </span>
              </div>
            </div>

            {!isWithdrawn && (
              <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                    Classification Awarded
                  </span>
                  <span className="font-bold text-emerald-400 text-sm">
                    {graduationClass}
                  </span>
                </div>
                <div className="sm:text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                    National Service (NSS) Posting
                  </span>
                  <span className="text-xs text-slate-200 font-medium">
                    {getNationalServicePosting()}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Life Summary Stats */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Quizzes Taken</span>
              <span className="font-mono font-bold text-white text-base">
                {student.quizzesTaken}
              </span>
            </div>
            <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Library TDBs</span>
              <span className="font-mono font-bold text-sky-400 text-base">
                {student.tdbSessions}
              </span>
            </div>
            <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Hall Morale Cred</span>
              <span className="font-mono font-bold text-red-400 text-base">
                {student.cred}%
              </span>
            </div>
          </div>

          {/* Dedication Banner */}
          <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl text-center text-xs text-slate-300">
            <span className="font-semibold text-amber-300 block mb-0.5">
              UCC Life · Authored &amp; Conceived by Paul Kissi Frimpong
            </span>
            <p className="text-[11px] text-slate-400">
              Dedicated to all past and present students of the University of Cape Coast (The University of Competitive Choice).
            </p>
          </div>

          {/* Restart */}
          <button
            onClick={() => {
              sounds.playClick();
              onRestart();
            }}
            className="w-full py-3 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-bold rounded-xl text-xs shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Enroll as a New Fresher (Level 100)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
