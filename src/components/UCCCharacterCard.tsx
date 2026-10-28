import React from 'react';
import { Student, Hall, Programme } from '../types/ucc';
import { Award, Zap, Heart, BookOpen, Shield, Flame } from 'lucide-react';

interface UCCCharacterCardProps {
  student: Student;
  hall: Hall;
  programme: Programme;
}

export const UCCCharacterCard: React.FC<UCCCharacterCardProps> = ({
  student,
  hall,
  programme
}) => {
  const getCGPATier = (cgpa: number) => {
    if (cgpa >= 3.6) return { label: 'First Class Honours', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' };
    if (cgpa >= 3.0) return { label: 'Second Class (Upper Division)', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' };
    if (cgpa >= 2.5) return { label: 'Second Class (Lower Division)', color: 'text-sky-400 bg-sky-400/10 border-sky-400/20' };
    if (cgpa >= 2.0) return { label: 'Third Class', color: 'text-orange-400 bg-orange-400/10 border-orange-400/20' };
    return { label: 'Academic Probation / Trail Warning', color: 'text-rose-400 bg-rose-400/10 border-rose-400/20' };
  };

  const tier = getCGPATier(student.cgpa);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl font-bold text-white font-display">
              {student.name}
            </span>
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-md border"
              style={{
                backgroundColor: `${hall.color}15`,
                color: hall.color,
                borderColor: `${hall.color}40`
              }}
            >
              {hall.moniker}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-slate-200 font-medium">{programme.name}</span>
            <span>·</span>
            <span>Level {student.level}</span>
            <span>·</span>
            <span>{programme.faculty}</span>
          </div>
        </div>

        {/* CGPA Display */}
        <div className="flex items-center gap-3 sm:text-right shrink-0">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
              Current CGPA
            </span>
            <span className="text-2xl font-black font-mono text-white leading-none">
              {student.cgpa.toFixed(2)}
            </span>
            <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
              Scale 4.00
            </span>
          </div>
          <div className="hidden sm:block">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border block ${tier.color}`}>
              {tier.label}
            </span>
            <span className="text-[10px] text-slate-400 block mt-1">
              Trailed Courses: <strong className="text-white">{student.trailedCourses}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
        {/* Exam Preparation */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-400 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              Academic Prep
            </span>
            <span className="font-mono font-bold text-sky-400">{student.academicPrep}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500 transition-all duration-300"
              style={{ width: `${student.academicPrep}%` }}
            />
          </div>
        </div>

        {/* Energy */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Stamina &amp; Energy
            </span>
            <span className="font-mono font-bold text-amber-400">{student.energy}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                student.energy > 30 ? 'bg-amber-400' : 'bg-rose-500'
              }`}
              style={{ width: `${student.energy}%` }}
            />
          </div>
        </div>

        {/* Morale / Mental Health */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-400 flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-400" />
              Campus Morale
            </span>
            <span className="font-mono font-bold text-emerald-400">{student.morale}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                student.morale > 40 ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
              style={{ width: `${student.morale}%` }}
            />
          </div>
        </div>

        {/* Hall Morale / Cred */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-400 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-red-500" />
              Hall Credibility
            </span>
            <span className="font-mono font-bold text-red-400">{student.cred}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-500 transition-all duration-300"
              style={{ width: `${student.cred}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
