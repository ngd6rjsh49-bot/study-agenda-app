import React, { useState } from 'react';
import { AgendaItem, Course, AcademicWeek } from '../types';
import { ChevronLeft, ChevronRight, Clock, Award, AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatDutchDate } from '../utils/calendar';

interface MonthCalendarProps {
  items: AgendaItem[];
  courses: Course[];
  weeks: AcademicWeek[];
  onSelectItem: (item: AgendaItem) => void;
}

export const MonthCalendar: React.FC<MonthCalendarProps> = ({
  items,
  courses,
  weeks,
  onSelectItem
}) => {
  // Academic months: 2026-09 to 2027-01
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 8, 1)); // Sep 2026

  const monthNames = [
    'Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni',
    'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December'
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Days in month
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();

  let startingDayOfWeek = firstDayOfMonth.getDay() - 1;
  if (startingDayOfWeek === -1) startingDayOfWeek = 6;

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const leadingBlanks = Array.from({ length: startingDayOfWeek }, (_, i) => i);

  const getWeekForDate = (dateStr: string) => {
    return weeks.find(w => dateStr >= w.startDate && dateStr <= w.endDate);
  };

  const getCourseColor = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.color;
  };

  const [selectedDayItems, setSelectedDayItems] = useState<{ date: string; items: AgendaItem[] } | null>(null);

  return (
    <div className="space-y-6">
      {/* Calendar Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              {monthNames[month]} {year}
            </h2>
            <p className="text-xs text-zinc-500 font-mono">
              Maandoverzicht academiejaar 2026–2027
            </p>
          </div>
        </div>

        {/* Quick Month Jumps & Arrows */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/60 p-1 rounded-lg text-xs font-semibold">
            {[
              { m: 8, y: 2026, label: 'Sep' },
              { m: 9, y: 2026, label: 'Okt' },
              { m: 10, y: 2026, label: 'Nov' },
              { m: 11, y: 2026, label: 'Dec' },
              { m: 0, y: 2027, label: 'Jan' }
            ].map((item) => {
              const isActive = month === item.m && year === item.y;
              return (
                <button
                  key={item.label}
                  onClick={() => setCurrentDate(new Date(item.y, item.m, 1))}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition cursor-pointer"
              title="Vorige maand"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition cursor-pointer"
              title="Volgende maand"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden shadow-2xs">
        {/* Day Header Row */}
        <div className="grid grid-cols-7 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-center py-2.5 text-xs font-mono font-bold text-zinc-500">
          <div>MAAN</div>
          <div>DINS</div>
          <div>WOEN</div>
          <div>DOND</div>
          <div>VRIJ</div>
          <div className="text-zinc-400">ZATE</div>
          <div className="text-zinc-400">ZOND</div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-zinc-100 dark:divide-zinc-800/60">
          {/* Blank leading slots */}
          {leadingBlanks.map((_, i) => (
            <div key={`blank-${i}`} className="min-h-[110px] bg-zinc-50/40 dark:bg-zinc-950/20 p-2" />
          ))}

          {/* Days */}
          {daysArray.map((day) => {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayItems = items.filter(
              (item) => item.date === dateStr || (item.endDate && dateStr >= item.date && dateStr <= item.endDate)
            );
            const week = getWeekForDate(dateStr);

            return (
              <div
                key={day}
                onClick={() => {
                  if (dayItems.length > 0) {
                    setSelectedDayItems({ date: dateStr, items: dayItems });
                  }
                }}
                className={`min-h-[110px] p-2 transition flex flex-col justify-between ${
                  dayItems.length > 0 ? 'cursor-pointer hover:bg-zinc-100/40 dark:hover:bg-zinc-800/40' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      {day}
                    </span>
                    {week && (
                      <span className="text-[9px] font-mono font-semibold text-zinc-400">
                        {week.weekNumber > 0 && week.weekNumber <= 12 ? `W${week.weekNumber}` : week.name.slice(0, 4)}
                      </span>
                    )}
                  </div>

                  {/* Day Badges */}
                  <div className="space-y-1 overflow-hidden max-h-[75px]">
                    {dayItems.slice(0, 3).map((item) => {
                      const color = getCourseColor(item.courseId);
                      const isDeadline = item.category === 'deadline';
                      const isExam = item.category === 'exam' || item.category === 'test_pe';

                      return (
                        <div
                          key={item.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectItem(item);
                          }}
                          className={`px-1.5 py-0.5 rounded text-[10px] font-medium truncate flex items-center gap-1 transition ${
                            isDeadline
                              ? 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 border border-red-200 dark:border-red-900'
                              : isExam
                              ? 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900'
                              : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
                          }`}
                          title={`${item.courseName}: ${item.title}`}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: color?.hex || '#71717a' }}
                          />
                          <span className="truncate">{item.title}</span>
                        </div>
                      );
                    })}

                    {dayItems.length > 3 && (
                      <div className="text-[10px] font-mono font-semibold text-zinc-400 pl-1">
                        +{dayItems.length - 3} meer...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Day Details Drawer/Modal */}
      {selectedDayItems && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-xl max-w-lg w-full p-5 shadow-xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Planning voor {formatDutchDate(selectedDayItems.date, { includeYear: true })}
                </h3>
                <p className="text-xs text-zinc-500 font-mono">
                  {selectedDayItems.items.length} onderdeel/onderdelen gepland
                </p>
              </div>
              <button
                onClick={() => setSelectedDayItems(null)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-sm font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
              {selectedDayItems.items.map((item) => {
                const color = getCourseColor(item.courseId);
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedDayItems(null);
                      onSelectItem(item);
                    }}
                    className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 cursor-pointer transition bg-zinc-50/50 dark:bg-zinc-800/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                        {item.courseName}
                      </span>
                      {item.weight && (
                        <span className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200">
                          Gewicht: {item.weight}
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-xs text-zinc-900 dark:text-zinc-100 mt-1">
                      {item.title}
                    </div>
                    {item.description && (
                      <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-2 text-[11px] font-mono text-zinc-400">
                      {item.time && <span>⏰ {item.time}</span>}
                      {item.location && <span>📍 {item.location}</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
              <button
                onClick={() => setSelectedDayItems(null)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 cursor-pointer"
              >
                Sluiten
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
