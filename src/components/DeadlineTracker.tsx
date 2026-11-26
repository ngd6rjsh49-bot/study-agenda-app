import React, { useState } from 'react';
import { AgendaItem, Course } from '../types';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  MapPin, 
  Calendar,
  Filter,
  Check,
  Flame,
  AlertCircle
} from 'lucide-react';
import { formatDutchDate, formatDayBadge } from '../utils/calendar';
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
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'completed'>('pending');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'deadline' | 'exam'>('all');

  const getCourseColor = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.color;
  };

  // Only trackables: deadlines and exams/tests
  const allDeliverables = items.filter(
    i => i.category === 'deadline' || i.category === 'exam' || i.category === 'test_pe'
  );

  let displayed = allDeliverables.filter(item => {
    if (activeFilter === 'pending') return !item.completed;
    if (activeFilter === 'completed') return item.completed;
    return true;
  });

  if (categoryFilter !== 'all') {
    if (categoryFilter === 'deadline') {
      displayed = displayed.filter(i => i.category === 'deadline');
    } else {
      displayed = displayed.filter(i => i.category === 'exam' || i.category === 'test_pe');
    }
  }

  // Sort chronologically
  displayed.sort((a, b) => a.date.localeCompare(b.date));

  const pendingCount = allDeliverables.filter(i => !i.completed).length;
  const completedCount = allDeliverables.filter(i => i.completed).length;

  const handleToggle = (e: React.MouseEvent, id: string, completed: boolean) => {
    e.stopPropagation();
    onToggleComplete(id);
    if (!completed) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  // Group displayed items into chronological phases
  const phase1 = displayed.filter(i => i.date <= '2026-11-01'); // Tot en met Lesweek 6
  const phase2 = displayed.filter(i => i.date > '2026-11-01' && i.date <= '2026-11-15'); // Lesweek 7 (Toetsweek)
  const phase3 = displayed.filter(i => i.date > '2026-11-15' && i.date <= '2026-12-20'); // Lesweek 8 - 12
  const phase4 = displayed.filter(i => i.date > '2026-12-20'); // Januari Examenblok

  const renderItemCard = (item: AgendaItem) => {
    const color = getCourseColor(item.courseId);
    const { dayName, dayNum, monthName } = formatDayBadge(item.date);
    const isDeadline = item.category === 'deadline';

    return (
      <div
        key={item.id}
        onClick={() => onSelectItem(item)}
        className={`group p-4 rounded-xl border transition-all duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
          item.completed
            ? 'bg-zinc-50/60 dark:bg-zinc-900/30 border-zinc-200/60 dark:border-zinc-800/60 opacity-60'
            : isDeadline
            ? 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-red-400 dark:hover:border-red-600 shadow-2xs'
            : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-amber-400 dark:hover:border-amber-600 shadow-2xs'
        }`}
      >
        {/* Left: Date Badge & Content */}
        <div className="flex items-start gap-3.5 flex-1 min-w-0">
          {/* Calendar Stamp */}
          <div className="w-12 h-12 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 flex flex-col items-center justify-center shrink-0 font-mono">
            <span className="text-[10px] font-bold text-zinc-400 uppercase leading-none">
              {monthName}
            </span>
            <span className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 leading-tight">
              {dayNum}
            </span>
            <span className="text-[9px] text-zinc-500 uppercase leading-none">
              {dayName}
            </span>
          </div>

          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: color?.hex || '#71717a' }}
                />
                {item.courseName}
              </span>

              <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded uppercase ${
                isDeadline
                  ? 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 border border-red-200 dark:border-red-900'
                  : 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900'
              }`}>
                {isDeadline ? 'Deadline' : 'Toets / Examen'}
              </span>

              {item.weekNumber && (
                <span className="text-[10px] font-mono text-zinc-400">
                  LW {item.weekNumber}
                </span>
              )}
            </div>

            <h4 className={`text-sm font-bold text-zinc-900 dark:text-zinc-100 ${item.completed ? 'line-through text-zinc-400' : ''}`}>
              {item.title}
            </h4>

            {item.description && (
              <p className="text-xs text-zinc-500 line-clamp-1">
                {item.description}
              </p>
            )}
          </div>
        </div>

        {/* Right: Meta & Completion Check */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-100 dark:border-zinc-800">
          <div className="flex flex-col sm:items-end gap-1 text-right">
            {item.weight && (
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                Gewicht: {item.weight}
              </span>
            )}
            <div className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
              {item.time && <span>⏰ {item.time}</span>}
              {item.location && <span>· 📍 {item.location}</span>}
            </div>
          </div>

          <button
            onClick={(e) => handleToggle(e, item.id, item.completed)}
            className="p-1 text-zinc-400 hover:text-emerald-600 transition cursor-pointer shrink-0"
            title={item.completed ? 'Markeer als openstaand' : 'Markeer als voltooid'}
          >
            {item.completed ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            ) : (
              <Circle className="w-5 h-5 hover:text-emerald-500" />
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Filter & Progress Bar */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        
        {/* Status Tabs */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveFilter('pending')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeFilter === 'pending'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            Nog te doen ({pendingCount})
          </button>
          <button
            onClick={() => setActiveFilter('completed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeFilter === 'completed'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            Voltooid ({completedCount})
          </button>
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            Alles ({allDeliverables.length})
          </button>
        </div>

        {/* Type toggle */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-400 text-[11px]">Filter:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
            className="bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-md px-2.5 py-1 text-xs border border-zinc-200 dark:border-zinc-700 cursor-pointer focus:outline-none"
          >
            <option value="all">Alle deadlines & toetsen</option>
            <option value="deadline">Enkel inleverdeadlines</option>
            <option value="exam">Enkel toetsen & examens</option>
          </select>
        </div>
      </div>

      {/* Chronological Blocks */}
      {displayed.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            Geen openstaande actiepunten!
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            Alle deadlines en toetsen in deze selectie zijn afgerond.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Phase 1: Lesweken 1-6 */}
          {phase1.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1.5 border-b border-zinc-200/70 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                  1. Eerste Semesterperiode (Lesweek 1 t.e.m. Lesweek 6)
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  PPT deadline, Proefexamen Word, Test oral Frans
                </span>
              </div>
              <div className="space-y-2">
                {phase1.map(renderItemCard)}
              </div>
            </div>
          )}

          {/* Phase 2: Lesweek 7 (Grote Toetsweek) */}
          {phase2.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1.5 border-b border-zinc-200/70 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                    2. Grote Toetsweek (Lesweek 7: 09/11 – 15/11)
                  </span>
                </div>
                <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300">
                  Proefexamen PM (20%), Toets Grammatica (10 pt) & Spelling (5 pt), Test Dico 1 (10%)
                </span>
              </div>
              <div className="space-y-2">
                {phase2.map(renderItemCard)}
              </div>
            </div>
          )}

          {/* Phase 3: Lesweken 8-12 */}
          {phase3.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1.5 border-b border-zinc-200/70 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                  3. Tweede Semesterperiode (Lesweek 8 t.e.m. Lesweek 12)
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  Word brochure deel 1 & 2 (15/100), Schrijfvaardigheidstoets (20 pt), Grammaire (20%)
                </span>
              </div>
              <div className="space-y-2">
                {phase3.map(renderItemCard)}
              </div>
            </div>
          )}

          {/* Phase 4: Januari Eindexamens */}
          {phase4.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1.5 border-b border-zinc-200/70 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                    4. Eindexamens Januari 2027
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  Eindexamens voor alle 5 vakken
                </span>
              </div>
              <div className="space-y-2">
                {phase4.map(renderItemCard)}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
