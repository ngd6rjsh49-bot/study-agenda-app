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

  // Day of week for first day (0 = Sunday, 1 = Monday)
  // In Europe, Monday is first day of week:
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {monthNames[month]} {year}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Maandkalender academiejaar 2026-2027
            </p>
          </div>
        </div>

        {/* Quick Month Jumps & Arrows */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setCurrentDate(new Date(2026, 8, 1))}
              className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                month === 8 && year === 2026 ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Sep
            </button>
            <button
              onClick={() => setCurrentDate(new Date(2026, 9, 1))}
              className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                month === 9 && year === 2026 ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Okt
            </button>
            <button
              onClick={() => setCurrentDate(new Date(2026, 10, 1))}
              className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                month === 10 && year === 2026 ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Nov
            </button>
            <button
              onClick={() => setCurrentDate(new Date(2026, 11, 1))}
              className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                month === 11 && year === 2026 ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Dec
            </button>
            <button
              onClick={() => setCurrentDate(new Date(2027, 0, 1))}
              className={`px-2 py-1 rounded-lg transition cursor-pointer ${
                month === 0 && year === 2027 ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Jan
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevMonth}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition cursor-pointer"
              title="Vorige maand"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition cursor-pointer"
              title="Volgende maand"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        {/* Day Header Row */}
        <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-center py-2.5 text-xs font-bold text-slate-600 dark:text-slate-400">
          <div>Maandag</div>
          <div>Dinsdag</div>
          <div>Woensdag</div>
          <div>Donderdag</div>
          <div>Vrijdag</div>
          <div className="text-slate-400 dark:text-slate-500">Zaterdag</div>
          <div className="text-slate-400 dark:text-slate-500">Zondag</div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-slate-100 dark:divide-slate-800">
          {/* Blank leading slots */}
          {leadingBlanks.map((_, i) => (
            <div key={`blank-${i}`} className="min-h-[110px] bg-slate-50/40 dark:bg-slate-950/20 p-2" />
          ))}

          {/* Days */}
          {daysArray.map((day) => {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayItems = items.filter(
              (item) => item.date === dateStr || (item.endDate && dateStr >= item.date && dateStr <= item.endDate)
            );
            const week = getWeekForDate(dateStr);
            const isToday = false; // demo fixed date in 2026

            return (
              <div
                key={day}
                onClick={() => {
                  if (dayItems.length > 0) {
                    setSelectedDayItems({ date: dateStr, items: dayItems });
                  }
                }}
                className={`min-h-[120px] p-2 transition flex flex-col justify-between ${
                  dayItems.length > 0 ? 'cursor-pointer hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20' : ''
                } ${isToday ? 'bg-indigo-50/50 dark:bg-indigo-950/40' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full ${
                        isToday
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {day}
                    </span>
                    {week && (
                      <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                        {week.weekNumber > 0 && week.weekNumber <= 12 ? `LW${week.weekNumber}` : week.name.slice(0, 4)}
                      </span>
                    )}
                  </div>

                  {/* Day Badges */}
                  <div className="space-y-1 overflow-hidden max-h-[85px]">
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
                          className={`px-1.5 py-0.5 rounded text-[11px] font-medium truncate flex items-center gap-1 transition ${
                            isDeadline
                              ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 border border-rose-300 dark:border-rose-800'
                              : isExam
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-800'
                              : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                          title={`${item.courseName}: ${item.title}`}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: color?.hex || '#6366f1' }}
                          />
                          <span className="truncate">{item.title}</span>
                        </div>
                      );
                    })}

                    {dayItems.length > 3 && (
                      <div className="text-[10px] font-semibold text-slate-400 pl-1">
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
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Planning voor {formatDutchDate(selectedDayItems.date, { includeYear: true })}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedDayItems.items.length} onderdeel/onderdelen gepland
                </p>
              </div>
              <button
                onClick={() => setSelectedDayItems(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {selectedDayItems.items.map((item) => {
                const color = getCourseColor(item.courseId);
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedDayItems(null);
                      onSelectItem(item);
                    }}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 cursor-pointer transition bg-slate-50 dark:bg-slate-800/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${color?.badge || 'bg-slate-200'}`}>
                        {item.courseName}
                      </span>
                      {item.weight && (
                        <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                          Gewicht: {item.weight}
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white mt-1.5">
                      {item.title}
                    </div>
                    {item.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                      {item.time && <span>⏰ {item.time}</span>}
                      {item.location && <span>📍 {item.location}</span>}
                      {item.category && <span className="capitalize">🏷️ {item.category.replace('_', ' ')}</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedDayItems(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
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
