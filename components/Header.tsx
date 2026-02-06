
import React from 'react';
import { ViewMode } from '../types';

interface HeaderProps {
  viewMode: ViewMode;
  onToggleView: () => void;
  isPubliclyEnabled: boolean;
  setIsPubliclyEnabled: (v: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  viewMode, 
  onToggleView, 
  isPubliclyEnabled, 
  setIsPubliclyEnabled 
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-900 flex items-center justify-center rounded-sm">
            <span className="text-white font-bold text-xs mono">D0</span>
          </div>
          <h1 className="font-extrabold text-xl tracking-tighter">DAYZERO</h1>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsPubliclyEnabled(!isPubliclyEnabled)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
              isPubliclyEnabled 
                ? 'bg-green-100 text-green-700 border border-green-200' 
                : 'bg-slate-100 text-slate-500 border border-slate-200'
            }`}
          >
            {isPubliclyEnabled ? 'Public View Enabled' : 'Private Mode'}
          </button>

          <button
            onClick={onToggleView}
            className="flex items-center gap-2 text-sm font-semibold hover:bg-slate-50 px-3 py-1.5 rounded-md transition-all border border-slate-200"
          >
            {viewMode === 'builder' ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                Preview Public
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                Back to Editor
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
