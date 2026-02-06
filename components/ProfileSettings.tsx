
import React from 'react';
import { Profile, Challenge } from '../types';

interface ProfileSettingsProps {
  profile: Profile;
  challenge: Challenge;
  onUpdateProfile: (p: Partial<Profile>) => void;
  onUpdateChallenge: (c: Partial<Challenge>) => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ 
  profile, 
  challenge, 
  onUpdateProfile, 
  onUpdateChallenge 
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 mono">Creator Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 mono">Public Name</label>
            <input 
              type="text" 
              value={profile.name}
              onChange={(e) => onUpdateProfile({ name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-slate-900 outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 mono">Handle</label>
            <input 
              type="text" 
              value={profile.handle}
              onChange={(e) => onUpdateProfile({ handle: e.target.value })}
              className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-slate-900 outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 mono">Bio</label>
            <textarea 
              value={profile.bio}
              onChange={(e) => onUpdateProfile({ bio: e.target.value })}
              rows={3}
              className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-slate-900 outline-none resize-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl shadow-lg text-white">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 mono">Challenge Info</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 mono">Challenge Title</label>
            <input 
              type="text" 
              value={challenge.title}
              onChange={(e) => onUpdateChallenge({ title: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-amber-400 outline-none text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 mono">Target Days</label>
            <input 
              type="number" 
              value={challenge.targetDays}
              onChange={(e) => onUpdateChallenge({ targetDays: parseInt(e.target.value) || 30 })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-amber-400 outline-none text-white"
            />
          </div>
        </div>
      </div>
      
      <div className="bg-amber-100 border border-amber-200 p-4 rounded-xl">
        <p className="text-amber-800 text-xs font-medium leading-relaxed">
          <strong>Pro Tip:</strong> All data is stored locally in your browser. Clearing site data will reset your logs. Keep your "Proof of Work" safe!
        </p>
      </div>
    </div>
  );
};

export default ProfileSettings;
