
import React from 'react';
import { LogEntry, Profile, Challenge } from '../types';
import Timeline from './Timeline';

interface PublicViewProps {
  logs: LogEntry[];
  profile: Profile;
  challenge: Challenge;
}

const PublicView: React.FC<PublicViewProps> = ({ logs, profile, challenge }) => {
  const totalDays = logs.length;
  const progressPercent = Math.min(Math.round((totalDays / challenge.targetDays) * 100), 100);

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-700">
      {/* Public Profile Header */}
      <section className="bg-white border-2 border-slate-900 rounded-[2.5rem] p-8 md:p-12 mb-12 shadow-[12px_12px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-amber-400 text-slate-900 font-black rounded-full text-xs mono uppercase tracking-widest">
              Live Challenge
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
              {challenge.title}
            </h2>
            <div className="flex items-center gap-4 pt-2">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-xl font-bold border border-slate-200">
                {profile.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">{profile.name}</p>
                <p className="text-slate-500 text-sm mono">{profile.handle}</p>
              </div>
            </div>
            <p className="text-slate-600 max-w-xl text-lg italic leading-relaxed pt-2">
              "{profile.bio}"
            </p>
          </div>
          
          <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-3xl border border-slate-200">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="absolute w-full h-full -rotate-90">
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-200" />
                <circle 
                  cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                  strokeDasharray={364.4} 
                  strokeDashoffset={364.4 - (364.4 * progressPercent) / 100} 
                  className="text-amber-500 transition-all duration-1000 ease-out" 
                />
              </svg>
              <div className="text-center">
                <span className="block text-3xl font-black text-slate-900">{totalDays}</span>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mono">Days In</span>
              </div>
            </div>
            <p className="mt-4 text-sm font-bold text-slate-500">Target: {challenge.targetDays} Days</p>
          </div>
        </div>
      </section>

      {/* Public Timeline */}
      <div className="max-w-2xl mx-auto py-12">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[2px] flex-1 bg-slate-200"></div>
          <h3 className="text-xl font-black text-slate-900 px-4 uppercase tracking-tighter mono">The Journey</h3>
          <div className="h-[2px] flex-1 bg-slate-200"></div>
        </div>
        
        <Timeline logs={logs} isEditable={false} />

        {logs.length > 0 && (
          <div className="mt-20 text-center space-y-4">
            <p className="text-slate-400 text-sm font-medium">Started on {new Date(challenge.startDate).toLocaleDateString()}</p>
            <div className="flex justify-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicView;
