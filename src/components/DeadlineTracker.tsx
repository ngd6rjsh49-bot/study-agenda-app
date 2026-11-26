import React, { useState } from 'react';
import { AgendaItem, Course } from '../types';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Calendar, 
  Filter, 
  Sparkles,
  Flame,
  Award
} from 'lucide-react';
import { formatDutchDate, getDaysRemaining } from '../utils/calendar';
import confetti from 'canvas-confetti';

interface DeadlineTrackerProps {
  items: AgendaItem[];
  courses: Course[];
  onToggleComplete: (id: string) => void;
  onSelectItem: (item: AgendaItem) => void;
}

export const DeadlineTracker: React.FC<DeadlineTrackerProps> = ({
  items,
  courses,
  onToggleComplete,
  onSelectItem
}) => {
  const [filter, setFilter] = useState<'pending' | 'completed' | 'all'>('pending');
  const [typeFilter, setTypeFilter] = useState<'all' | 'deadlines' | 'exams' | 'homework'>('all');

  const getCourseColor = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.color;
  };

  // Only consider deadlines, exams, PE tests, and homework
  const trackableItems = items.filter(
    (i) => i.category === 'deadline' || i.category === 'exam' || i.category === 'test_pe' || i.category === 'homework'
  );

  // Filter based on completion status
  let filtered = trackableItems.filter((item) => {
    if (filter === 'pending') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  // Filter based on type
  if (typeFilter === 'deadlines') {
    filtered = filtered.filter(i => i.category === 'deadline');
  } else if (typeFilter === 'exams') {
    filtered = filtered.filter(i => i.category === 'exam' || i.category === 'test_pe');
  } else if (typeFilter === 'homework') {
    filtered = filtered.filter(i => i.category === 'homework');
  }

  // Sort by date ascending
  filtered.sort((a, b) => a.date.localeCompare(b.date));

  const pendingCount = trackableItems.filter(i => !i.completed).length;
  const completedCount = trackableItems.filter(i => i.completed).length;

  const handleToggle = (id: string, currentlyCompleted: boolean) => {
    onToggleComplete(id);
    if (!currentlyCompleted) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <Flame className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {pendingCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Openstaande deadlines & toetsen
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {completedCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Succesvol afgerond
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {Math.round((completedCount / (trackableItems.length || 1)) * 100)}%
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Voortgang academiejaar
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          <button
            onClick={() => setFilter('pending')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex-1 sm:flex-none ${
              filter === 'pending'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
            }`}
          >
            Nog te doen ({pendingCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex-1 sm:flex-none ${
              filter === 'completed'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
            }`}
          >
            Voltooid ({completedCount})
          </button>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex-1 sm:flex-none ${
              filter === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
            }`}
          >
            Alles ({trackableItems.length})
          </button>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg px-2.5 py-1.5 text-xs border border-slate-200 dark:border-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">Alle types</option>
            <option value="deadlines">Alleen Deadlines</option>
            <option value="exams">Alleen Toetsen & Examens</option>
            <option value="homework">Alleen To Do / Huiswerk</option>
          </select>
        </div>
      </div>

      {/* Deadlines List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Geen openstaande items!
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Alles in deze categorie is netjes afgerond.
            </p>
          </div>
        ) : (
          filtered.map((item) => {
            const color = getCourseColor(item.courseId);
            const isDeadline = item.category === 'deadline';
            const isExam = item.category === 'exam' || item.category === 'test_pe';
            const isHomework = item.category === 'homework';

            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                  item.completed
                    ? 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60'
                    : isDeadline
                    ? 'bg-white dark:bg-slate-900 border-rose-200 dark:border-rose-900/60 hover:border-rose-400 shadow-sm'
                    : isExam
                    ? 'bg-white dark:bg-slate-900 border-amber-200 dark:border-amber-900/60 hover:border-amber-400 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400 shadow-sm'
                }`}
              >
                {/* Left side details */}
                <div className="flex items-start gap-3 flex-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle(item.id, item.completed);
                    }}
                    className="pt-0.5 text-slate-400 hover:text-emerald-600 transition cursor-pointer shrink-0"
                    title={item.completed ? 'Markeer als niet gedaan' : 'Markeer als gedaan'}
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <Circle className="w-6 h-6 hover:text-emerald-500" />
                    )}
                  </button>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${color?.badge || 'bg-slate-100'}`}>
                        {item.courseName}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                          isDeadline
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                            : isExam
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                        }`}
                      >
                        {isDeadline ? 'Deadline' : isExam ? 'Toets / Examen' : 'To Do'}
                      </span>
                      {item.weekNumber && (
                        <span className="text-[11px] text-slate-400 font-semibold">
                          Lesweek {item.weekNumber}
                        </span>
                      )}
                    </div>

                    <h4 className={`text-base font-bold text-slate-900 dark:text-white ${item.completed ? 'line-through text-slate-400' : ''}`}>
                      {item.title}
                    </h4>

                    {item.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right side: Date, Weight & Time */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100 dark:border-slate-800 gap-1.5 shrink-0">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{formatDutchDate(item.date, { includeYear: true })}</span>
                  </div>

                  {item.time && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{item.time}</span>
                    </div>
                  )}

                  {item.weight && (
                    <span className="px-2 py-0.5 rounded-lg text-xs font-extrabold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      Gewicht: {item.weight}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
