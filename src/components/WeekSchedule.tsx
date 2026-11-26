import React from 'react';
import { AgendaItem, Course, AcademicWeek } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Circle, 
  Clock, 
  MapPin, 
  AlertCircle,
  FileCheck2
} from 'lucide-react';
import { formatDutchDate } from '../utils/calendar';
import confetti from 'canvas-confetti';

interface WeekScheduleProps {
  currentWeekNumber: number;
  onSelectWeek: (weekNum: number) => void;
  weeks: AcademicWeek[];
  items: AgendaItem[];
  courses: Course[];
  onToggleComplete: (itemId: string) => void;
  onSelectItem: (item: AgendaItem) => void;
  selectedGroup: string;
}

export const WeekSchedule: React.FC<WeekScheduleProps> = ({
  currentWeekNumber,
  onSelectWeek,
  weeks,
  items,
  courses,
  onToggleComplete,
  onSelectItem,
  selectedGroup
}) => {
  const currentWeek = weeks.find((w) => w.weekNumber === currentWeekNumber) || weeks[0];

  const weekItems = items.filter((item) => {
    if (item.weekNumber !== currentWeekNumber) return false;
    // Check group filtering for Office Tools
    if (item.courseId === 'officetools' && item.group && selectedGroup !== 'Alle groepen') {
      if (item.group !== 'Alle groepen' && !item.group.includes(selectedGroup)) {
        return false;
      }
    }
    return true;
  });

  const deliverablesThisWeek = weekItems.filter(
    (i) => i.category === 'deadline' || i.category === 'exam' || i.category === 'test_pe'
  );

  const completedCount = weekItems.filter((i) => i.completed).length;

  const handlePrev = () => {
    if (currentWeekNumber > 1) {
      onSelectWeek(currentWeekNumber - 1);
    }
  };

  const handleNext = () => {
    if (currentWeekNumber < 12) {
      onSelectWeek(currentWeekNumber + 1);
    }
  };

  const handleCheck = (e: React.MouseEvent, id: string, currentlyCompleted: boolean) => {
    e.stopPropagation();
    onToggleComplete(id);
    if (!currentlyCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Week Selector Bar */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 p-4 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Week Label */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-mono font-bold text-sm flex flex-col items-center justify-center shrink-0">
              <span className="text-[9px] uppercase tracking-wider text-zinc-400">WK</span>
              <span className="leading-none text-base">{currentWeek.weekNumber}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  {currentWeek.name}
                </h2>
                {currentWeek.isHoliday && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                    Vakantie
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-500 font-mono">
                {formatDutchDate(currentWeek.startDate)} – {formatDutchDate(currentWeek.endDate, { includeYear: true })}
              </p>
            </div>
          </div>

          {/* Quick Week Tabs & Prev/Next */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            <button
              onClick={handlePrev}
              disabled={currentWeekNumber <= 1}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 disabled:opacity-30 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((w) => (
                <button
                  key={w}
                  onClick={() => onSelectWeek(w)}
                  className={`w-7 h-7 rounded-md font-mono text-xs font-semibold transition cursor-pointer ${
                    currentWeekNumber === w
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={currentWeekNumber >= 12}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 disabled:opacity-30 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Deliverables / Deadlines Focus Card for this specific week */}
      {deliverablesThisWeek.length > 0 && (
        <div className="p-4 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/40 dark:bg-red-950/20 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-red-900 dark:text-red-200">
                Belangrijk deze week: {deliverablesThisWeek.length} deadlines & toetsen
              </h3>
            </div>
            <span className="text-[11px] font-mono text-red-700 dark:text-red-400">
              Telt mee voor evaluatie
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {deliverablesThisWeek.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-red-200/80 dark:border-red-900/40 flex items-center justify-between gap-3 cursor-pointer hover:border-red-400 transition"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500">
                    <span className="font-bold text-red-600 dark:text-red-400 uppercase">
                      {item.category === 'deadline' ? 'DEADLINE' : 'TOETS'}
                    </span>
                    <span>·</span>
                    <span>{item.courseName}</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate mt-0.5">
                    {item.title}
                  </h4>
                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5">
                    📅 {formatDutchDate(item.date, { short: true })} {item.time && `om ${item.time}`}
                    {item.weight && <span className="font-bold text-zinc-800 dark:text-zinc-200 ml-1">({item.weight})</span>}
                  </div>
                </div>

                <button
                  onClick={(e) => handleCheck(e, item.id, item.completed)}
                  className="p-1 text-zinc-400 hover:text-emerald-600 transition shrink-0"
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Courses Schedule Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {courses.map((course) => {
          const courseWeekItems = weekItems.filter((i) => i.courseId === course.id);
          if (courseWeekItems.length === 0) return null;

          return (
            <div
              key={course.id}
              className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden flex flex-col justify-between shadow-2xs"
            >
              <div>
                {/* Course Header */}
                <div className="p-3.5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/60 dark:bg-zinc-900/60">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: course.color.hex }}
                    />
                    <div>
                      <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                        {course.name}
                      </h3>
                      <div className="text-[10px] font-mono text-zinc-400">
                        {course.code}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {courseWeekItems.length} items
                  </span>
                </div>

                {/* Items */}
                <div className="p-3.5 divide-y divide-zinc-100 dark:divide-zinc-800/60 space-y-3">
                  {courseWeekItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => onSelectItem(item)}
                      className={`pt-3 first:pt-0 flex items-start justify-between gap-3 cursor-pointer ${
                        item.completed ? 'opacity-50' : ''
                      }`}
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded uppercase ${
                              item.category === 'deadline'
                                ? 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 border border-red-200 dark:border-red-900'
                                : item.category === 'exam' || item.category === 'test_pe'
                                ? 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900'
                                : item.category === 'homework'
                                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900'
                                : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            }`}
                          >
                            {item.category === 'homework' ? 'To Do na les' : item.category}
                          </span>

                          {item.time && (
                            <span className="text-[10px] font-mono text-zinc-500">
                              ⏰ {item.time}
                            </span>
                          )}

                          {item.location && (
                            <span className="text-[10px] font-mono text-zinc-500">
                              📍 {item.location}
                            </span>
                          )}
                        </div>

                        <div className={`text-xs font-bold text-zinc-900 dark:text-zinc-100 ${
                          item.completed ? 'line-through text-zinc-400' : ''
                        }`}>
                          {item.title}
                        </div>

                        {item.description && (
                          <p className="text-[11px] text-zinc-500 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={(e) => handleCheck(e, item.id, item.completed)}
                        className="p-1 text-zinc-400 hover:text-emerald-600 transition shrink-0"
                      >
                        {item.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
