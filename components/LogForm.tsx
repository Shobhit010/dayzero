
import React, { useState, useRef } from 'react';
import { LogEntry } from '../types';

interface LogFormProps {
  onAddLog: (log: LogEntry) => void;
  nextDayNumber: number;
}

const LogForm: React.FC<LogFormProps> = ({ onAddLog, nextDayNumber }) => {
  const [content, setContent] = useState('');
  const [links, setLinks] = useState('');
  const [screenshot, setScreenshot] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("File too large. Max 2MB for local storage safety.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);

    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      dayNumber: nextDayNumber,
      date: new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      content: content.trim(),
      links: links.trim(),
      screenshot,
      timestamp: Date.now()
    };

    // Simulate small delay for feedback
    setTimeout(() => {
      onAddLog(newLog);
      setContent('');
      setLinks('');
      setScreenshot(undefined);
      setIsSubmitting(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 400);
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-white border-2 border-slate-900 p-6 md:p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="px-3 py-1 bg-amber-400 text-slate-900 font-black rounded-full text-sm mono">
          DAY {nextDayNumber}
        </span>
        <h3 className="font-bold text-lg">Daily Log</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 mono">
            Progress Update
          </label>
          <textarea
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Today I designed the layout for..."
            rows={4}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 mono">
              Links (Optional)
            </label>
            <input
              type="text"
              value={links}
              onChange={(e) => setLinks(e.target.value)}
              placeholder="github.com/..., myapp.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 mono">
              Proof (Optional Image)
            </label>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-slate-900 file:text-white hover:file:bg-slate-800 cursor-pointer"
            />
          </div>
        </div>

        {screenshot && (
          <div className="relative group w-32 h-32">
            <img src={screenshot} alt="Preview" className="w-full h-full object-cover rounded-xl border border-slate-200" />
            <button 
              type="button"
              onClick={() => setScreenshot(undefined)}
              className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
            isSubmitting 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          {isSubmitting ? (
            'Logging progress...'
          ) : (
            <>
              Submit Day {nextDayNumber}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default LogForm;
