import React from 'react';
import { Course, EventCategory } from '../types';
import { Filter, Layers, Check } from 'lucide-react';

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
    { id: 'all', label: 'Alle types' },
    { id: 'deadline', label: 'Deadlines' },
    { id: 'exam', label: 'Examens' },
    { id: 'test_pe', label: 'PE Toetsen' },
    { id: 'homework', label: 'Huiswerk / To Do' },
    { id: 'lecture', label: 'Lessen' },
    { id: 'briefing', label: 'Briefings' }
  ];

  const groups = ['Alle groepen', '1POM & ICM', '1EPM A/B/C', '1EPM D/E/F'];

  return (
    <div className="bg-zinc-50/70 dark:bg-zinc-950/60 border-b border-zinc-200/80 dark:border-zinc-800/80 px-4 sm:px-6 lg:px-8 py-2.5 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        
        {/* Course Chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 mr-1">
            Vak:
          </span>
          <button
            onClick={() => onSelectCourse(null)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer border ${
              selectedCourseId === null
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100 shadow-xs'
                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
            }`}
          >
            Alle vakken
          </button>
          {courses.map((c) => {
            const isSelected = selectedCourseId === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onSelectCourse(isSelected ? null : c.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer border ${
                  isSelected
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border-zinc-900 dark:border-zinc-100 ring-1 ring-zinc-900/10 shadow-xs'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: c.color.hex }}
                />
                <span>{c.shortName}</span>
                {isSelected && <Check className="w-3 h-3 text-zinc-900 dark:text-zinc-100" />}
              </button>
            );
          })}
        </div>

        {/* Secondary filters */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-zinc-400 text-[11px]">Type:</span>
            <select
              value={selectedCategory}
              onChange={(e) => onSelectCategory(e.target.value as EventCategory | 'all')}
              className="bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-md px-2 py-1 text-xs border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-900 cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-zinc-400 text-[11px]">Roostergroep:</span>
            <select
              value={selectedGroup}
              onChange={(e) => onSelectGroup(e.target.value)}
              className="bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-md px-2 py-1 text-xs border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-900 cursor-pointer"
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
