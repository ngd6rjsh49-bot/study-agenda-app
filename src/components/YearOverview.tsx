import React from 'react';
import { Course, AgendaItem, AcademicWeek } from '../types';
import { 
  Calendar, 
  AlertTriangle, 
  FileCheck2, 
  Award, 
  ArrowRight,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { formatDutchDate } from '../utils/calendar';

interface YearOverviewProps {
  weeks: AcademicWeek[];
  items: AgendaItem[];
  courses: Course[];
  onSelectWeek: (weekNum: number) => void;
  onSelectItem: (item: AgendaItem) => void;
}

export const YearOverview: React.FC<YearOverviewProps> = ({
  weeks,
  items,
  courses,
  onSelectWeek,
  onSelectItem
}) => {
  const getCourseColor = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.color;
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Intro Banner */}
      <div className="rounded-2xl p-6 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Volledig Academiejaar 2026-2027 Geanalyseerd</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Semester 1: Lessen, Permanente Evaluaties & Examens
          </h2>
          <p className="mt-2 text-sm text-indigo-100/90 leading-relaxed">
            Alle documenten uit Toledo (Projectmanagement, Office Tools, Nederlands, Français A2 en Bedrijfsmanagement) zijn samengevoegd in één overzichtelijk jaartraject. Klik op een week om direct het lesrooster te openen.
          </p>

          {/* Key Milestones Quick Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-indigo-700/50">
            <div>
              <div className="text-[11px] font-medium text-indigo-300">Start Lessen</div>
              <div className="text-sm font-bold text-white">21 Sep 2026 (LW1)</div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-rose-300">Eerste Deadlinepiek</div>
              <div className="text-sm font-bold text-white">Week 6 (Eind Okt)</div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-amber-300">Grote Toetsweek</div>
              <div className="text-sm font-bold text-white">Week 7 & 11</div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-emerald-300">Examenperiode</div>
              <div className="text-sm font-bold text-white">Januari 2027</div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Chronologische Roadmap (Lesweek 1 t.e.m. Eindexamens)</span>
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            12 lesweken + Herfstvakantie + Examens
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {weeks.map((week) => {
            const weekItems = items.filter((i) => i.weekNumber === week.weekNumber);
            const deadlines = weekItems.filter((i) => i.category === 'deadline');
            const exams = weekItems.filter((i) => i.category === 'exam' || i.category === 'test_pe');
            const hasMilestones = deadlines.length > 0 || exams.length > 0;

            const isHoliday = week.isHoliday;
            const isExamPeriod = week.weekNumber === 99;

            return (
              <div
                key={week.weekNumber}
                className={`rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  isExamPeriod
                    ? 'bg-gradient-to-br from-indigo-950 to-slate-900 border-indigo-700 text-white shadow-lg'
                    : isHoliday
                    ? 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/40'
                    : hasMilestones
                    ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700'
                    : 'bg-white/80 dark:bg-slate-900/80 border-slate-200/80 dark:border-slate-800/80'
                }`}
              >
                <div className="p-4 sm:p-5">
                  {/* Header of Week */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-base font-extrabold ${isExamPeriod ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                          {week.name}
                        </span>
                        {isHoliday && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                            Vakantie
                          </span>
                        )}
                      </div>
                      <div className={`text-xs ${isExamPeriod ? 'text-indigo-300' : 'text-slate-500 dark:text-slate-400'}`}>
                        {formatDutchDate(week.startDate, { short: true })} – {formatDutchDate(week.endDate, { short: true, includeYear: true })}
                      </div>
                    </div>

                    {/* Milestones count badge */}
                    {hasMilestones && (
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                        isExamPeriod
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                      }`}>
                        <AlertTriangle className="w-3 h-3" />
                        <span>{deadlines.length + exams.length} deadlines/toetsen</span>
                      </span>
                    )}
                  </div>

                  {/* Highlights of this week */}
                  <div className="space-y-2 mt-3">
                    {/* Deadlines */}
                    {deadlines.map((item) => {
                      const color = getCourseColor(item.courseId);
                      return (
                        <div
                          key={item.id}
                          onClick={() => onSelectItem(item)}
                          className={`p-2 rounded-xl text-xs font-medium cursor-pointer transition flex items-center justify-between gap-2 ${
                            item.completed
                              ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 line-through'
                              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-900/50'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                            <span className="font-bold text-[11px] px-1 py-0.5 rounded bg-white/70 dark:bg-black/30">
                              {color ? item.courseName.split(' ')[0] : 'Taak'}
                            </span>
                            <span className="truncate">{item.title}</span>
                          </div>
                          {item.weight && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-200/60 dark:bg-rose-900 text-rose-900 dark:text-rose-100 shrink-0">
                              {item.weight}
                            </span>
                          )}
                        </div>
                      );
                    })}

                    {/* Exams / Tests */}
                    {exams.map((item) => {
                      return (
                        <div
                          key={item.id}
                          onClick={() => onSelectItem(item)}
                          className={`p-2 rounded-xl text-xs font-medium cursor-pointer transition flex items-center justify-between gap-2 ${
                            isExamPeriod
                              ? 'bg-indigo-900/60 hover:bg-indigo-900/90 text-indigo-100 border border-indigo-700'
                              : item.completed
                              ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 line-through'
                              : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-900/60 hover:bg-amber-100 dark:hover:bg-amber-900/50'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span className="truncate font-semibold">{item.title}</span>
                          </div>
                          {item.weight && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-200/60 dark:bg-amber-900 text-amber-900 dark:text-amber-100 shrink-0">
                              {item.weight}
                            </span>
                          )}
                        </div>
                      );
                    })}

                    {/* If no milestones, show lecture summary */}
                    {!hasMilestones && !isHoliday && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        <span>{weekItems.length} lesonderdelen & opdrachten</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer / CTA to open week schedule */}
                {!isExamPeriod && week.weekNumber > 0 && week.weekNumber <= 12 && (
                  <div className="p-3 bg-slate-50/70 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800/80 rounded-b-2xl">
                    <button
                      onClick={() => onSelectWeek(week.weekNumber)}
                      className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 py-1 transition cursor-pointer"
                    >
                      <span>Bekijk Lesrooster Week {week.weekNumber}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
