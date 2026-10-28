import React, { useState } from 'react';
import { Character, Job } from '../types/game';
import { JOBS } from '../data/gameData';
import { sounds } from '../utils/sound';
import { Briefcase, Zap, Award, ArrowUpRight, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

interface HustleTabProps {
  character: Character;
  onApplyJob: (job: Job) => void;
  onWorkShift: () => void;
  onSideGig: (gigName: string, cashReward: number, energyCost: number) => void;
}

export const HustleTab: React.FC<HustleTabProps> = ({
  character,
  onApplyJob,
  onWorkShift,
  onSideGig
}) => {
  const [filter, setFilter] = useState<'all' | 'street' | 'trade' | 'tech' | 'corporate' | 'creative' | 'elite'>('all');
  const currencySymbol = character.city === 'accra' ? 'GH₵' : '₦';

  const currentJob = JOBS.find((j) => j.id === character.currentJobId);

  const availableJobs = JOBS.filter((j) => {
    if (j.city && j.city !== character.city) return false;
    if (filter === 'all') return true;
    return j.category === filter;
  });

  const getSalary = (job: Job) => {
    return character.city === 'accra' ? job.salary.accra : job.salary.lagos;
  };

  const handleApply = (job: Job) => {
    if (character.smarts < job.reqSmarts || character.streetCred < job.reqCred) {
      sounds.playAlert();
      return;
    }
    sounds.playFanfare();
    onApplyJob(job);
  };

  return (
    <div className="space-y-6">
      {/* Current Job Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Active Employment / Primary Hustle
            </span>
            <h2 className="text-2xl font-bold text-white font-display">
              {currentJob ? currentJob.title : 'Unemployed / Full-Time Street Roamer'}
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              {currentJob
                ? currentJob.description
                : 'No formal contract. Surviving on hand-to-mouth hustles and side-gigs.'}
            </p>
          </div>

          {currentJob && (
            <div className="flex flex-col items-start sm:items-end shrink-0">
              <span className="text-xs text-slate-400">Monthly Compensation</span>
              <span className="text-xl font-bold font-mono text-emerald-400">
                {currencySymbol}{getSalary(currentJob).toLocaleString()}
              </span>
              <span className="text-[11px] text-slate-400">
                Exp: {character.experienceMonths} months
              </span>
            </div>
          )}
        </div>

        {/* Work Shift Action */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Energy Remaining: <strong className="font-mono text-white">{character.energy}%</strong></span>
          </div>

          <button
            onClick={() => {
              if (character.energy >= 20) {
                sounds.playCash();
                onWorkShift();
              } else {
                sounds.playAlert();
              }
            }}
            disabled={character.energy < 20}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold rounded-xl text-xs transition-colors shadow-sm flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4" />
            <span>Put In Extra Overtime (-20 Energy, +Bonus Pay)</span>
          </button>
        </div>
      </div>

      {/* Quick Daily Side Gigs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-white font-display mb-1">
          Quick Street Gigs &amp; Odd Jobs
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Need fast cash right now? Take a quick street run before the sun sets.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => {
              const pay = character.city === 'accra' ? 60 : 6000;
              onSideGig('Rush Hour Traffic Hawking', pay, 15);
            }}
            disabled={character.energy < 15}
            className="p-4 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-left transition-all disabled:opacity-40"
          >
            <span className="block font-semibold text-xs text-white mb-1">
              {character.city === 'accra' ? 'Sell Plantain Chips in Traffic' : 'Sell Gala & Drinks at Bridge'}
            </span>
            <div className="flex justify-between items-center text-[11px] text-slate-400 mt-2">
              <span className="text-emerald-400 font-mono font-semibold">
                +{currencySymbol}{(character.city === 'accra' ? 60 : 6000).toLocaleString()}
              </span>
              <span className="text-amber-400 font-mono">-15 Energy</span>
            </div>
          </button>

          <button
            onClick={() => {
              const pay = character.city === 'accra' ? 120 : 12000;
              onSideGig('Tech Market Device Repairs', pay, 20);
            }}
            disabled={character.energy < 20}
            className="p-4 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-left transition-all disabled:opacity-40"
          >
            <span className="block font-semibold text-xs text-white mb-1">
              {character.city === 'accra' ? 'Flash 3 Androids in Kantamanto' : 'Screen Replacement in Computer Village'}
            </span>
            <div className="flex justify-between items-center text-[11px] text-slate-400 mt-2">
              <span className="text-emerald-400 font-mono font-semibold">
                +{currencySymbol}{(character.city === 'accra' ? 120 : 12000).toLocaleString()}
              </span>
              <span className="text-amber-400 font-mono">-20 Energy</span>
            </div>
          </button>

          <button
            onClick={() => {
              const pay = character.city === 'accra' ? 250 : 25000;
              onSideGig('Event Promoter Weekend Night Gig', pay, 25);
            }}
            disabled={character.energy < 25}
            className="p-4 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-left transition-all disabled:opacity-40"
          >
            <span className="block font-semibold text-xs text-white mb-1">
              {character.city === 'accra' ? 'VIP Usher at Osu Beach Club' : 'Party Hype & Bottle Service in Lekki'}
            </span>
            <div className="flex justify-between items-center text-[11px] text-slate-400 mt-2">
              <span className="text-emerald-400 font-mono font-semibold">
                +{currencySymbol}{(character.city === 'accra' ? 250 : 25000).toLocaleString()}
              </span>
              <span className="text-amber-400 font-mono">-25 Energy</span>
            </div>
          </button>
        </div>
      </div>

      {/* Available Jobs Directory */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              Job Market &amp; Career Board
            </h3>
            <p className="text-xs text-slate-400">
              Apply for higher earning positions. Requires street credibility and smarts.
            </p>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto">
            {(['all', 'street', 'trade', 'tech', 'corporate', 'creative', 'elite'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap capitalize ${
                  filter === cat
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Job Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableJobs.map((job) => {
            const isCurrent = character.currentJobId === job.id;
            const salary = getSalary(job);
            const hasSmarts = character.smarts >= job.reqSmarts;
            const hasCred = character.streetCred >= job.reqCred;
            const canApply = hasSmarts && hasCred && !isCurrent;

            return (
              <div
                key={job.id}
                className={`p-5 rounded-xl border flex flex-col justify-between transition-all ${
                  isCurrent
                    ? 'bg-emerald-950/30 border-emerald-800/80 shadow-sm'
                    : 'bg-slate-800/50 hover:bg-slate-800 border-slate-700/80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-bold text-white text-sm font-display">{job.title}</h4>
                    <span className="text-xs font-bold font-mono text-emerald-400 whitespace-nowrap">
                      {currencySymbol}{salary.toLocaleString()}/mo
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {job.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-400 space-x-2">
                    <span className={hasSmarts ? 'text-slate-300' : 'text-rose-400'}>
                      🧠 Smarts {job.reqSmarts}
                    </span>
                    <span>·</span>
                    <span className={hasCred ? 'text-slate-300' : 'text-rose-400'}>
                      👑 Cred {job.reqCred}
                    </span>
                  </div>

                  {isCurrent ? (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Current Job
                    </span>
                  ) : (
                    <button
                      onClick={() => handleApply(job)}
                      disabled={!canApply}
                      className="px-3.5 py-1.5 bg-slate-700 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-40 disabled:hover:bg-slate-700 disabled:hover:text-white text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                    >
                      <span>Apply</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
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
