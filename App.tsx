
import React, { useState, useEffect, useRef } from 'react';
import { WORKOUT_SCHEDULE } from './constants';
import { WorkoutDay, HistoryState } from './types';
import LogTable from './components/LogTable';

const App: React.FC = () => {
  const [activeDay, setActiveDay] = useState<WorkoutDay | null>(null);
  const [history, setHistory] = useState<HistoryState>(() => {
    const saved = localStorage.getItem('workout_history');
    return saved ? JSON.parse(saved) : {};
  });
  const [currentValues, setCurrentValues] = useState<{ [key: string]: { load: string; reps: string } }>({});
  const [input, setInput] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem('workout_history', JSON.stringify(history));
  }, [history]);

  const handleManualInput = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toUpperCase();
    
    const dayMatch = WORKOUT_SCHEDULE.find(d => cmd.includes(d.id));
    if (dayMatch) {
      setActiveDay(dayMatch);
      setCurrentValues({});
      setMessage(null);
    } else {
      // Basic heuristic for save command if the user types something like "SALVAR"
      if (cmd === 'SALVAR' || cmd === 'SAVE') {
        saveCurrentWorkout();
      } else {
        setMessage('Comando não reconhecido. Digite um dia da semana (SEGUNDA, TERÇA, etc).');
      }
    }
    setInput('');
  };

  const handleInputChange = (exerciseName: string, field: 'load' | 'reps', value: string) => {
    setCurrentValues(prev => ({
      ...prev,
      [exerciseName]: {
        ...prev[exerciseName],
        [field]: value
      }
    }));
  };

  const saveCurrentWorkout = () => {
    if (!activeDay) return;

    const newLastLoad = { ...(history[activeDay.id]?.lastLoad || {}) };
    Object.keys(currentValues).forEach(exName => {
      const val = currentValues[exName];
      if (val.load) {
        newLastLoad[exName] = `${val.load}kg (${val.reps || '0'} reps)`;
      }
    });

    setHistory(prev => ({
      ...prev,
      [activeDay.id]: {
        lastLoad: newLastLoad
      }
    }));

    setMessage('Salvamento confirmado.');
    // Keep the table visible but clear "current" to show "Previous" updated
    setCurrentValues({});
  };

  return (
    <div className="min-h-screen bg-[#0f172a] p-4 md:p-8 flex flex-col items-center">
      {/* Profile Header */}
      <div className="w-full max-w-4xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Log de Treinos</h1>
          <div className="flex gap-4 mt-2">
            <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-semibold text-slate-400 border border-slate-700">1,64m | 75kg</span>
            <span className="px-3 py-1 bg-sky-900/30 rounded-full text-xs font-semibold text-sky-400 border border-sky-800">Foco: Glúteos / Bíceps</span>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {WORKOUT_SCHEDULE.map(day => (
            <button
              key={day.id}
              onClick={() => { setActiveDay(day); setCurrentValues({}); setMessage(null); }}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                activeDay?.id === day.id 
                ? 'bg-sky-600 text-white' 
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {day.id}
            </button>
          ))}
        </div>
      </div>

      {/* Input Field */}
      <form onSubmit={handleManualInput} className="w-full max-w-4xl mb-8 relative">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite o dia (ex: SEGUNDA) ou comando..."
          className="w-full bg-slate-900 border-2 border-slate-800 rounded-2xl px-6 py-4 text-lg focus:outline-none focus:border-sky-500 transition-colors shadow-xl text-white placeholder-slate-600"
        />
        <button 
          type="submit"
          className="absolute right-3 top-3 px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-bold shadow-lg transition-all active:scale-95"
        >
          OK
        </button>
      </form>

      {/* Message Feedback */}
      {message && (
        <div className="w-full max-w-4xl mb-6 p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/50 text-emerald-400 text-center font-medium animate-pulse">
          {message}
        </div>
      )}

      {/* Workout Table */}
      {activeDay && (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
          <LogTable
            day={activeDay}
            history={history}
            currentValues={currentValues}
            onChange={handleInputChange}
            onSave={saveCurrentWorkout}
          />
        </div>
      )}

      {!activeDay && !message && (
        <div className="flex flex-col items-center justify-center mt-12 text-slate-500 space-y-4">
          <svg className="w-16 h-16 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          <p className="text-lg">Selecione ou digite um dia para começar.</p>
        </div>
      )}
    </div>
  );
};

export default App;
