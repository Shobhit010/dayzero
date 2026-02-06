
import React from 'react';
import { LogEntry } from '../types';

interface TimelineProps {
  logs: LogEntry[];
  onDeleteLog?: (id: string) => void;
  isEditable?: boolean;
}

const Timeline: React.FC<TimelineProps> = ({ logs, onDeleteLog, isEditable }) => {
  if (logs.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-100 rounded-3xl border border-dashed border-slate-300">
        <p className="text-slate-400 font-medium">No logs yet. The best time to start was yesterday. The second best time is now.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200">
      {logs.map((log) => (
        <div key={log.id} className="relative pl-12 group">
          {/* Dot */}
          <div className="absolute left-0 top-1 w-10 h-10 bg-white border-2 border-slate-900 rounded-full flex items-center justify-center z-10 transition-transform group-hover:scale-110">
            <span className="text-[10px] font-black mono leading-none">{log.dayNumber}</span>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mono">
                {log.date}
              </span>
              {isEditable && onDeleteLog && (
                <button 
                  onClick={() => onDeleteLog(log.id)}
                  className="text-slate-300 hover:text-red-500 transition-colors"
                  title="Delete Log"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              )}
            </div>

            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap mb-4 font-medium">
              {log.content}
            </p>

            {log.links && (
              <div className="flex flex-wrap gap-2 mb-4">
                {log.links.split(',').map((link, idx) => {
                  const cleanLink = link.trim().startsWith('http') ? link.trim() : `https://${link.trim()}`;
                  return (
                    <a 
                      key={idx}
                      href={cleanLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold hover:bg-slate-200 transition-colors"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      {link.trim().replace(/^https?:\/\//, '')}
                    </a>
                  );
                })}
              </div>
            )}

            {log.screenshot && (
              <div className="rounded-xl overflow-hidden border border-slate-100 cursor-zoom-in group/img">
                <img 
                  src={log.screenshot} 
                  alt={`Proof for Day ${log.dayNumber}`} 
                  className="w-full h-auto object-cover max-h-[400px] transition-transform duration-500 group-hover/img:scale-[1.02]"
                  onClick={() => window.open(log.screenshot, '_blank')}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
