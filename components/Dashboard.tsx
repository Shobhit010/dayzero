
import React from 'react';
import { LogEntry, Profile, Challenge } from '../types';
import LogForm from './LogForm';
import Timeline from './Timeline';
import ProfileSettings from './ProfileSettings';

interface DashboardProps {
  logs: LogEntry[];
  onAddLog: (log: LogEntry) => void;
  onDeleteLog: (id: string) => void;
  profile: Profile;
  challenge: Challenge;
  onUpdateProfile: (p: Partial<Profile>) => void;
  onUpdateChallenge: (c: Partial<Challenge>) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  logs, 
  onAddLog, 
  onDeleteLog,
  profile, 
  challenge,
  onUpdateProfile,
  onUpdateChallenge
}) => {
  const currentStreak = calculateStreak(logs);
  const totalDays = logs.length;

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <section className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
          What did you build today?
        </h2>
        <p className="text-slate-500 text-lg">
          Consistency is the only metric that matters.
        </p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Current Streak" value={`${currentStreak} Days`} sub="Keep the momentum" />
        <StatCard label="Total Progress" value={`${totalDays} Logs`} sub="Proof of work" />
        <StatCard label="Target" value={`${challenge.targetDays} Days`} sub={challenge.title} />
        <StatCard 
          label="Completion" 
          value={`${Math.round((totalDays / challenge.targetDays) * 100)}%`} 
          sub="Towards the goal" 
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <LogForm 
            onAddLog={onAddLog} 
            nextDayNumber={logs.length > 0 ? logs[0].dayNumber + 1 : 1} 
          />
          <div className="pt-8 border-t border-slate-200">
            <h3 className="text-2xl font-bold mb-6">Timeline</h3>
            <Timeline logs={logs} onDeleteLog={onDeleteLog} isEditable={true} />
          </div>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24">
          <ProfileSettings 
            profile={profile} 
            challenge={challenge}
            onUpdateProfile={onUpdateProfile}
            onUpdateChallenge={onUpdateChallenge}
          />
        </aside>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; sub: string }> = ({ label, value, sub }) => (
  <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm">
    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1 mono">{label}</span>
    <span className="text-2xl font-black text-slate-900 block">{value}</span>
    <span className="text-xs text-slate-500 block mt-1">{sub}</span>
  </div>
);

function calculateStreak(logs: LogEntry[]): number {
  if (logs.length === 0) return 0;
  
  const sortedLogs = [...logs].sort((a, b) => b.timestamp - a.timestamp);
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (let i = 0; i < sortedLogs.length; i++) {
    const logDate = new Date(sortedLogs[i].timestamp);
    logDate.setHours(0, 0, 0, 0);

    const diff = Math.floor((currentDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));
    
    // If diff is 0, they posted today. If diff is 1, they posted yesterday.
    // Allow diff 0 or 1 to start/continue streak
    if (i === 0 && diff > 1) return 0; // Missed today and yesterday

    if (diff <= streak + 1) {
      // Logic for streak counting
      // This is a simplified streak. Real streaks check consecutive calendar days.
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export default Dashboard;
