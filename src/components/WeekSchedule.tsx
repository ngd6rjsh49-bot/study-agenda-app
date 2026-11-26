import React from 'react';
import { AgendaItem, Course, AcademicWeek } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  CheckCircle2, 
  Circle, 
  Clock, 
  MapPin, 
  AlertCircle,
  HelpCircle,
  CheckCheck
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

  const lectures = weekItems.filter((i) => i.category === 'lecture' || i.category === 'briefing');
  const deadlines = weekItems.filter((i) => i.category === 'deadline');
  const exams = weekItems.filter((i) => i.category === 'exam' || i.category === 'test_pe');
  const homework = weekItems.filter((i) => i.category === 'homework');

  const completedCount = weekItems.filter((i) => i.completed).length;
  const progressPercent = weekItems.length > 0 ? Math.round((completedCount / weekItems.length) * 100) : 0;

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

  const handleCheck = (id: string, currentlyCompleted: boolean) => {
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
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Week Title & Dates */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex flex-col items-center justify-center font-extrabold shadow-md shadow-indigo-600/20">
              <span className="text-[10px] uppercase tracking-wider font-semibold">Week</span>
              <span className="text-xl leading-none">{currentWeek.weekNumber}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {currentWeek.name}
                </h2>
                {currentWeek.isHoliday && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                    Vakantieweek
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatDutchDate(currentWeek.startDate)} t.e.m. {formatDutchDate(currentWeek.endDate, { includeYear: true })}
              </p>
            </div>
          </div>

          {/* Quick Week Tabs & Prev/Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentWeekNumber <= 1}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="Vorige lesweek"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1 overflow-x-auto max-w-xs sm:max-w-md py-1">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((w) => (
                <button
                  key={w}
                  onClick={() => onSelectWeek(w)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition shrink-0 cursor-pointer ${
                    currentWeekNumber === w
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={currentWeekNumber >= 12}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="Volgende lesweek"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Week Progress Bar */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCheck className="w-4 h-4 text-emerald-500" />
            <span>
              <strong>{completedCount}</strong> van <strong>{weekItems.length}</strong> onderdelen voltooid
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-28 sm:w-44 bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-bold text-slate-700 dark:text-slate-300">{progressPercent}%</span>
          </div>
        </div>
      </div>

      {/* Highlights for this week (Deadlines & Exams) */}
      {(deadlines.length > 0 || exams.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deadlines.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border-2 border-rose-200 dark:border-rose-900/60 shadow-sm flex items-start justify-between gap-3 cursor-pointer hover:border-rose-400 transition"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-rose-600 text-white">
                    Deadline
                  </span>
                  <span className="text-xs font-bold text-rose-900 dark:text-rose-200">
                    {item.courseName}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
                <div className="text-xs text-rose-700 dark:text-rose-300 font-semibold pt-1">
                  📅 {formatDutchDate(item.date)} {item.time && `om ${item.time}`}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCheck(item.id, item.completed);
                }}
                className="p-1 text-rose-600 hover:text-rose-800 cursor-pointer shrink-0"
              >
                {item.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                ) : (
                  <Circle className="w-6 h-6 text-rose-400 hover:text-rose-600" />
                )}
              </button>
            </div>
          ))}

          {exams.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-200 dark:border-amber-900/60 shadow-sm flex items-start justify-between gap-3 cursor-pointer hover:border-amber-400 transition"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-600 text-white">
                    {item.category === 'exam' ? 'Examen / Toets' : 'Permanente Evaluatie'}
                  </span>
                  <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
                    {item.courseName}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-amber-800 dark:text-amber-300 font-semibold pt-1">
                  <span>📅 {formatDutchDate(item.date)}</span>
                  {item.weight && <span className="bg-amber-100 dark:bg-amber-900 px-1.5 py-0.5 rounded">Gewicht: {item.weight}</span>}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCheck(item.id, item.completed);
                }}
                className="p-1 text-amber-600 hover:text-amber-800 cursor-pointer shrink-0"
              >
                {item.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                ) : (
                  <Circle className="w-6 h-6 text-amber-400 hover:text-amber-600" />
                )}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Main Grid: All Courses for this week */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {courses.map((course) => {
          const courseWeekItems = weekItems.filter((i) => i.courseId === course.id);
          if (courseWeekItems.length === 0) return null;

          return (
            <div
              key={course.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Course Header Bar */}
                <div className={`p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between ${course.color.bg}`}>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: course.color.hex }}
                    />
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {course.name}
                      </h3>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Code: {course.code}
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${course.color.badge}`}>
                    {courseWeekItems.length} activiteiten
                  </span>
                </div>

                {/* Items List */}
                <div className="p-4 divide-y divide-slate-100 dark:divide-slate-800 space-y-3">
                  {courseWeekItems.map((item) => {
                    const isHomework = item.category === 'homework';
                    return (
                      <div
                        key={item.id}
                        className={`pt-3 first:pt-0 flex items-start justify-between gap-3 ${
                          item.completed ? 'opacity-60' : ''
                        }`}
                      >
                        <div
                          onClick={() => onSelectItem(item)}
                          className="space-y-1 cursor-pointer flex-1"
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                                item.category === 'deadline'
                                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                                  : item.category === 'exam' || item.category === 'test_pe'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                                  : isHomework
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              {item.category === 'homework' ? 'Huiswerk / To Do' : item.category}
                            </span>
                            {item.time && (
                              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {item.time}
                              </span>
                            )}
                            {item.location && (
                              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {item.location}
                              </span>
                            )}
                          </div>

                          <div className={`font-bold text-xs sm:text-sm text-slate-900 dark:text-white ${
                            item.completed ? 'line-through' : ''
                          }`}>
                            {item.title}
                          </div>

                          {item.description && (
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {item.description}
                            </p>
                          )}
                        </div>

                        {/* Interactive Checkbox for student completion */}
                        <button
                          onClick={() => handleCheck(item.id, item.completed)}
                          className="pt-1 text-slate-400 hover:text-emerald-600 transition cursor-pointer shrink-0"
                          title={item.completed ? 'Markeer als niet voltooid' : 'Markeer als voltooid'}
                        >
                          {item.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
