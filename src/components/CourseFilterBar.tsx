import React from 'react';
import { Course, EventCategory } from '../types';
import { Filter, Layers, CheckCircle2 } from 'lucide-react';

interface CourseFilterBarProps {
  courses: Course[];
  selectedCourseId: string | null;
  onSelectCourse: (id: string | null) => void;
  selectedCategory: EventCategory | 'all';
  onSelectCategory: (cat: EventCategory | 'all') => void;
  selectedGroup: string;
  onSelectGroup: (group: string) => void;
}

export const CourseFilterBar: React.FC<CourseFilterBarProps> = ({
  courses,
  selectedCourseId,
  onSelectCourse,
  selectedCategory,
  onSelectCategory,
  selectedGroup,
  onSelectGroup
}) => {
  const categories: Array<{ id: EventCategory | 'all'; label: string }> = [
    { id: 'all', label: 'Alle Categorieën' },
    { id: 'deadline', label: '🚨 Deadlines' },
    { id: 'exam', label: '📝 Examens' },
    { id: 'test_pe', label: '🎯 PE Toetsen' },
    { id: 'homework', label: '✅ To Do / Huiswerk' },
    { id: 'lecture', label: '📚 Lesinhoud' },
    { id: 'briefing', label: '📢 Briefings' }
  ];

  const groups = ['Alle groepen', '1POM & ICM', '1EPM A/B/C', '1EPM D/E/F'];

  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        
        {/* Course Chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 mr-1 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            Vak:
          </span>
          <button
            onClick={() => onSelectCourse(null)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              selectedCourseId === null
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Alle ({courses.length})
          </button>
          {courses.map((c) => {
            const isSelected = selectedCourseId === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onSelectCourse(isSelected ? null : c.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                  isSelected
                    ? `${c.color.badge} border-current ring-2 ring-current/20`
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: c.color.hex }}
                />
                <span>{c.shortName}</span>
                {isSelected && <CheckCircle2 className="w-3 h-3 ml-0.5" />}
              </button>
            );
          })}
        </div>

        {/* Secondary filters: Category & Group */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Category Dropdown */}
          <div className="flex items-center gap-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => onSelectCategory(e.target.value as EventCategory | 'all')}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg px-2.5 py-1 text-xs border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Group Selector for Office Tools */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 text-[11px]">Groep:</span>
            <select
              value={selectedGroup}
              onChange={(e) => onSelectGroup(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg px-2.5 py-1 text-xs border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              {groups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

      </div>
    </div>
  );
};
