import React from 'react';
import { Course, AgendaItem, AcademicWeek } from '../types';
import { 
  Calendar, 
  ArrowRight,
  Clock, 
  MapPin, 
  CheckCircle2, 
  Circle,
  AlertCircle
} from 'lucide-react';
import { formatDutchDate, formatDayBadge } from '../utils/calendar';
import confetti from 'canvas-confetti';

interface YearOverviewProps {
  weeks: AcademicWeek[];
  items: AgendaItem[];
  courses: Course[];
  onSelectWeek: (weekNum: number) => void;
  onSelectItem: (item: AgendaItem) => void;
  onToggleComplete?: (id: string) => void;
}

export const YearOverview: React.FC<YearOverviewProps> = ({
  weeks,
  items,
  courses,
  onSelectWeek,
  onSelectItem,
  onToggleComplete
}) => {
  const getCourseColor = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.color;
  };

  // Find upcoming critical milestones (deadlines & exams that are pending)
  const upcomingDeliverables = items
    .filter(i => (i.category === 'deadline' || i.category === 'exam' || i.category === 'test_pe'))
    .sort((a, b) => a.date.localeCompare(b.date));

  const pendingDeliverables = upcomingDeliverables.filter(i => !i.completed).slice(0, 4);

  const handleCheck = (e: React.MouseEvent, id: string, completed: boolean) => {
    e.stopPropagation();
    if (onToggleComplete) {
      onToggleComplete(id);
      if (!completed) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Action Center: Wat staat er nu op de planning? */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Eerstvolgende deadlines & toetsmomenten
            </h2>
          </div>
          <span className="text-xs text-zinc-500 font-mono">
            Chronologisch gesorteerd
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {pendingDeliverables.map((item) => {
            const color = getCourseColor(item.courseId);
            const { dayName, dayNum, monthName } = formatDayBadge(item.date);
            const isDeadline = item.category === 'deadline';

            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="group relative bg-white dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800 rounded-xl p-3.5 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all cursor-pointer flex flex-col justify-between shadow-2xs"
              >
                <div>
                  {/* Top Bar with Date Badge & Course Pill */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: color?.hex || '#71717a' }}
                      />
                      <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                        {item.courseName.split(' ')[0]}
                      </span>
                    </div>

                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                      isDeadline 
                        ? 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 border border-red-200 dark:border-red-900' 
                        : 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900'
                    }`}>
                      {isDeadline ? 'Deadline' : 'Toets'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>

                  {/* Weight if available */}
                  {item.weight && (
                    <div className="mt-1 font-mono text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
                      Gewicht: <strong className="text-zinc-900 dark:text-zinc-100">{item.weight}</strong>
                    </div>
                  )}
                </div>

                {/* Footer with exact time & check action */}
                <div className="mt-3 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[11px]">
                  <div className="font-mono text-zinc-500 dark:text-zinc-400">
                    <strong className="text-zinc-800 dark:text-zinc-200 uppercase">{dayName} {dayNum} {monthName}</strong>
                    {item.time && ` · ${item.time}`}
                  </div>

                  <button
                    onClick={(e) => handleCheck(e, item.id, item.completed)}
                    className="text-zinc-400 hover:text-emerald-600 transition p-0.5"
                    title="Markeer als voltooid"
                  >
                    <Circle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Structured Roadmap: Week 1 t.e.m. Eindexamens */}
      <section className="space-y-4">
        <div className="flex items-center justify-between pb-1 border-b border-zinc-200/80 dark:border-zinc-800/80">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Academisch Traject (Lesweek 1 t.e.m. Examenperiode)
            </h2>
            <p className="text-xs text-zinc-500">
              Klik op een week om direct het lesrooster, de hoorcolleges en huiswerktaken te zien
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-500">
            12 lesweken · Herfstvakantie · Examens
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {weeks.map((week) => {
            const weekItems = items.filter((i) => i.weekNumber === week.weekNumber);
            const deadlines = weekItems.filter((i) => i.category === 'deadline');
            const exams = weekItems.filter((i) => i.category === 'exam' || i.category === 'test_pe');
            const hasCriticals = deadlines.length > 0 || exams.length > 0;
            const isHoliday = week.isHoliday;
            const isExamPeriod = week.weekNumber === 99;

            return (
              <div
                key={week.weekNumber}
                onClick={() => {
                  if (week.weekNumber > 0 && week.weekNumber <= 12) {
                    onSelectWeek(week.weekNumber);
                  }
                }}
                className={`rounded-xl border transition-all duration-150 p-4 flex flex-col justify-between ${
                  isExamPeriod
                    ? 'bg-zinc-950 text-white border-zinc-700 shadow-sm'
                    : isHoliday
                    ? 'bg-zinc-50/50 dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800/80'
                    : hasCriticals
                    ? 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 shadow-2xs cursor-pointer'
                    : 'bg-white dark:bg-zinc-900/60 border-zinc-200/70 dark:border-zinc-800/60 hover:border-zinc-300 dark:hover:border-zinc-700 cursor-pointer'
                }`}
              >
                <div>
                  {/* Week Header */}
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {week.name}
                        </span>
                        {isHoliday && (
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                            Vakantie
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 mt-0.5">
                        {formatDutchDate(week.startDate, { short: true })} – {formatDutchDate(week.endDate, { short: true, includeYear: true })}
                      </div>
                    </div>

                    {hasCriticals && (
                      <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                        {deadlines.length + exams.length} actiepunten
                      </span>
                    )}
                  </div>

                  {/* Highlights list */}
                  <div className="mt-3 space-y-1.5">
                    {deadlines.map((item) => (
                      <div
                        key={item.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectItem(item);
                        }}
                        className="text-xs p-2 rounded-lg bg-red-50/70 dark:bg-red-950/40 border border-red-200/80 dark:border-red-900/60 text-red-900 dark:text-red-200 flex items-center justify-between gap-2 hover:border-red-400 transition"
                      >
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="font-mono text-[10px] font-bold uppercase text-red-600 dark:text-red-400">
                            DEADLINE
                          </span>
                          <span className="truncate font-semibold">{item.title}</span>
                        </div>
                        {item.weight && (
                          <span className="font-mono text-[10px] font-bold shrink-0">
                            {item.weight}
                          </span>
                        )}
                      </div>
                    ))}

                    {exams.map((item) => (
                      <div
                        key={item.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectItem(item);
                        }}
                        className={`text-xs p-2 rounded-lg border flex items-center justify-between gap-2 transition ${
                          isExamPeriod
                            ? 'bg-zinc-900 text-zinc-100 border-zinc-700 hover:border-zinc-500'
                            : 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 hover:border-amber-400'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="font-mono text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400">
                            {item.category === 'exam' ? 'EXAMEN' : 'TOETS'}
                          </span>
                          <span className="truncate font-semibold">{item.title}</span>
                        </div>
                        {item.weight && (
                          <span className="font-mono text-[10px] font-bold shrink-0">
                            {item.weight}
                          </span>
                        )}
                      </div>
                    ))}

                    {!hasCriticals && !isHoliday && (
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 py-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{weekItems.length} lesonderdelen & opdrachten</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Week Action link */}
                {!isExamPeriod && week.weekNumber > 0 && week.weekNumber <= 12 && (
                  <div className="mt-4 pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 font-medium">
                    <span>Bekijk lesrooster & taken</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
