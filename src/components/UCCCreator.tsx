import React, { useState } from 'react';
import { HallId, ProgrammeId, Student, Hall, Programme } from '../types/ucc';
import { UCC_HALLS, UCC_PROGRAMMES } from '../data/uccData';
import { sounds } from '../utils/sound';
import { GraduationCap, Shield, Sparkles, BookOpen, User, Flame } from 'lucide-react';

interface UCCCreatorProps {
  onStartGame: (student: Student) => void;
}

export const UCCCreator: React.FC<UCCCreatorProps> = ({ onStartGame }) => {
  const [name, setName] = useState('Kwame Frimpong');
  const [gender, setGender] = useState<'male' | 'female' | 'nonbinary'>('male');
  const [selectedHallId, setSelectedHallId] = useState<HallId>('casford');
  const [selectedProgrammeId, setSelectedProgrammeId] = useState<ProgrammeId>('cs');

  // Filter halls if gender restricted
  const availableHalls = UCC_HALLS.filter((h) => {
    if (gender === 'male' && h.gender === 'female') return false;
    if (gender === 'female' && h.gender === 'male') return false;
    return true;
  });

  const selectedHall = UCC_HALLS.find((h) => h.id === selectedHallId) || UCC_HALLS[0];
  const selectedProgramme = UCC_PROGRAMMES.find((p) => p.id === selectedProgrammeId) || UCC_PROGRAMMES[0];

  const handleGenderChange = (newGender: 'male' | 'female' | 'nonbinary') => {
    setGender(newGender);
    sounds.playClick();
    if (newGender === 'female' && selectedHallId === 'casford') {
      setSelectedHallId('adehye');
    } else if (newGender === 'male' && selectedHallId === 'adehye') {
      setSelectedHallId('casford');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playFanfare();

    const student: Student = {
      name: name.trim() || 'Paul Frimpong',
      gender,
      hallId: selectedHallId,
      programmeId: selectedProgrammeId,
      level: 100,
      semester: 1,
      week: 1,
      cgpa: 3.50, // Fresh start
      lastGpa: 3.50,
      academicPrep: 60,
      energy: 90,
      morale: 85,
      cred: selectedHall.credBonus,
      cash: 450, // Freshers MoMo allowance
      hasLaptop: true,
      hasCalculator: true,
      hasElectricKettle: false,
      hasRechargeableFan: false,
      hasPragyaPass: false,
      inventory: ['Matriculation Gown', 'Lecture Notebooks', 'Sam Jonah Library Card'],
      quizzesTaken: 0,
      quizzesPassed: 0,
      trailedCourses: 0,
      tdbSessions: 0,
      historyLogs: [
        {
          id: 'matriculation',
          level: 100,
          semester: 1,
          week: 1,
          message: `Officially matriculated into University of Cape Coast! Allocated to ${selectedHall.moniker} studying ${selectedProgramme.name}. Ready to conquer quizzes and graduate First Class!`,
          category: 'academic'
        }
      ],
      isGraduated: false,
      isWithdrawn: false
    };

    onStartGame(student);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto w-full">
        {/* Title & Author Lockup */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            University of Cape Coast Simulator
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display mb-3 text-white">
            UCC Life
          </h1>
          <p className="text-sm sm:text-base font-semibold text-amber-400 max-w-xl mx-auto">
            Created &amp; Conceived by Paul Kissi Frimpong
          </p>
          <p className="text-xs text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
            Experience authentic campus living at "The University of Competitive Choice". Survive sudden quizzes at CELT, master Sam Jonah library TDBs, ride yellow Pragyas, eat Science Gob3, and graduate with First Class honours!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Identity Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-white font-display mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-amber-400" />
              Fresher Student Profile
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Full Student Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Paul Kissi Frimpong"
                  required
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Gender Affiliation
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['male', 'female', 'nonbinary'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleGenderChange(g)}
                      className={`py-2 text-xs font-semibold rounded-xl border capitalize transition-colors ${
                        gender === g
                          ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Hall Selection */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" />
                Select Hall of Residence / Hostel
              </h2>
              <span className="text-xs text-slate-400">
                Determines campus location &amp; hall morale
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {availableHalls.map((hall) => {
                const isSelected = selectedHallId === hall.id;
                return (
                  <button
                    key={hall.id}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedHallId(hall.id);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-800 border-amber-400 shadow-md ring-1 ring-amber-400'
                        : 'bg-slate-950/60 hover:bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <h3 className="font-bold text-white text-sm leading-snug">{hall.name}</h3>
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: hall.color }}
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-amber-300 block mb-2">
                        {hall.moniker}
                      </span>
                      <p className="text-[11px] text-slate-400 leading-relaxed mb-3 line-clamp-2">
                        {hall.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                      <span>{hall.location}</span>
                      <span className="font-mono text-emerald-400 font-bold">
                        +{hall.credBonus} Cred
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Programme Selection */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-white font-display mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-400" />
              Academic Degree Programme
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {UCC_PROGRAMMES.map((prog) => {
                const isSelected = selectedProgrammeId === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedProgrammeId(prog.id);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-sky-400 shadow-md ring-1 ring-sky-400'
                        : 'bg-slate-950/60 hover:bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-bold text-white text-sm">{prog.name}</h3>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 whitespace-nowrap">
                        {prog.difficulty}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 block mb-2">
                      {prog.faculty} · {prog.primaryLocation}
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {prog.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 text-center">
            <button
              type="submit"
              className="px-10 py-4 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl transition-all tracking-wide flex items-center gap-2 mx-auto"
            >
              <GraduationCap className="w-5 h-5" />
              <span>Matriculate &amp; Enter UCC Campus</span>
            </button>
            <p className="text-xs text-slate-500 mt-3">
              Starts at Level 100, Semester 1 with GH₵450 MoMo Fresher upkeep allowance.
            </p>
          </div>
        </form>
      </div>

      {/* Footer Notice */}
      <footer className="mt-12 text-center text-xs text-slate-500">
        UCC Life · The University of Competitive Choice · Created by Paul Kissi Frimpong
      </footer>
    </div>
  );
};
