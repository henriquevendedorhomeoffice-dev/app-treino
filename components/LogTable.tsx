
import React from 'react';
import { WorkoutDay, HistoryState } from '../types';

interface LogTableProps {
  day: WorkoutDay;
  history: HistoryState;
  currentValues: { [key: string]: { load: string; reps: string } };
  onChange: (exerciseName: string, field: 'load' | 'reps', value: string) => void;
  onSave: () => void;
}

const LogTable: React.FC<LogTableProps> = ({ day, history, currentValues, onChange, onSave }) => {
  const previousLoads = history[day.id]?.lastLoad || {};

  return (
    <div className="w-full max-w-4xl mx-auto overflow-hidden rounded-xl border border-slate-700 bg-slate-900/50 shadow-2xl backdrop-blur-sm">
      <div className="px-6 py-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-sky-400">Dia: {day.label}</h2>
          <p className="text-sm text-slate-400 font-medium">Foco: {day.focus}</p>
        </div>
        <button
          onClick={onSave}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-semibold transition-all active:scale-95 shadow-lg shadow-sky-900/20"
        >
          Salvar Treino
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800/30">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-700">Exercício</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-700">Músculo</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-700">Séries/Reps</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-700">Carga Ant.</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-700">Carga Atual</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-700">Reps</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {day.exercises.map((ex) => (
              <tr key={ex.name} className="hover:bg-slate-800/40 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-slate-200">{ex.name}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{ex.muscle}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{ex.sets}</td>
                <td className="px-6 py-4 text-sm text-sky-500 font-mono">
                  {previousLoads[ex.name] || '[Histórico]'}
                </td>
                <td className="px-6 py-4">
                  <input
                    type="text"
                    placeholder="[ ]"
                    value={currentValues[ex.name]?.load || ''}
                    onChange={(e) => onChange(ex.name, 'load', e.target.value)}
                    className="w-20 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500 text-white placeholder-slate-600"
                  />
                </td>
                <td className="px-6 py-4">
                  <input
                    type="text"
                    placeholder="[ ]"
                    value={currentValues[ex.name]?.reps || ''}
                    onChange={(e) => onChange(ex.name, 'reps', e.target.value)}
                    className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500 text-white placeholder-slate-600"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogTable;
