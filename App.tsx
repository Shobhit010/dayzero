
import React, { useState, useEffect, useCallback } from 'react';
import { LogEntry, Profile, Challenge, ViewMode } from './types';
import { INITIAL_PROFILE, INITIAL_CHALLENGE, LOCAL_STORAGE_KEYS } from './constants';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PublicView from './components/PublicView';

const App: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [profile, setProfile] = useState<Profile>(INITIAL_PROFILE);
  const [challenge, setChallenge] = useState<Challenge>(INITIAL_CHALLENGE);
  const [viewMode, setViewMode] = useState<ViewMode>('builder');
  const [isPubliclyEnabled, setIsPubliclyEnabled] = useState(false);

  // Load data from LocalStorage on mount
  useEffect(() => {
    const savedLogs = localStorage.getItem(LOCAL_STORAGE_KEYS.LOGS);
    const savedProfile = localStorage.getItem(LOCAL_STORAGE_KEYS.PROFILE);
    const savedChallenge = localStorage.getItem(LOCAL_STORAGE_KEYS.CHALLENGE);
    const savedPublicStatus = localStorage.getItem(LOCAL_STORAGE_KEYS.PUBLIC_MODE);

    if (savedLogs) setLogs(JSON.parse(savedLogs));
    if (savedProfile) setProfile(JSON.parse(savedProfile));
    if (savedChallenge) setChallenge(JSON.parse(savedChallenge));
    if (savedPublicStatus) setIsPubliclyEnabled(JSON.parse(savedPublicStatus));
  }, []);

  // Save data to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.LOGS, JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CHALLENGE, JSON.stringify(challenge));
  }, [challenge]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.PUBLIC_MODE, JSON.stringify(isPubliclyEnabled));
  }, [isPubliclyEnabled]);

  const addLog = (newLog: LogEntry) => {
    setLogs(prev => [newLog, ...prev]);
  };

  const deleteLog = (id: string) => {
    if (window.confirm("Are you sure you want to delete this log?")) {
      setLogs(prev => prev.filter(l => l.id !== id));
    }
  };

  const updateProfile = (p: Partial<Profile>) => setProfile(prev => ({ ...prev, ...p }));
  const updateChallenge = (c: Partial<Challenge>) => setChallenge(prev => ({ ...prev, ...c }));

  const toggleViewMode = () => {
    setViewMode(prev => prev === 'builder' ? 'public' : 'builder');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-amber-100 selection:text-amber-900">
      <Header 
        viewMode={viewMode} 
        onToggleView={toggleViewMode} 
        isPubliclyEnabled={isPubliclyEnabled}
        setIsPubliclyEnabled={setIsPubliclyEnabled}
      />
      
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8">
        {viewMode === 'builder' ? (
          <Dashboard 
            logs={logs} 
            onAddLog={addLog} 
            onDeleteLog={deleteLog}
            profile={profile}
            challenge={challenge}
            onUpdateProfile={updateProfile}
            onUpdateChallenge={updateChallenge}
          />
        ) : (
          <PublicView 
            logs={logs} 
            profile={profile} 
            challenge={challenge} 
          />
        )}
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm mono">
        &copy; {new Date().getFullYear()} DAYZERO — BUILD IN PUBLIC.
      </footer>
    </div>
  );
};

export default App;
