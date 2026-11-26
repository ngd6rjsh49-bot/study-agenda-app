import React from 'react';
import { 
  CalendarRange, 
  Calendar as CalendarIcon, 
  Clock, 
  CheckSquare, 
  TableProperties, 
  FileText 
} from 'lucide-react';

export type TabType = 'year' | 'month' | 'week' | 'deadlines' | 'matrix' | 'files';

interface NavigationProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  pendingDeadlinesCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onSelectTab,
  pendingDeadlinesCount
}) => {
  const tabs = [
    {
      id: 'year' as TabType,
      label: 'Jaaroverzicht & Tijdlijn',
      icon: CalendarRange,
      desc: 'Semesterroadmap & vakanties'
    },
    {
      id: 'month' as TabType,
      label: 'Maandkalender',
      icon: CalendarIcon,
      desc: 'Volledig academiejaar'
    },
    {
      id: 'week' as TabType,
      label: 'Wekelijks Lesrooster',
      icon: Clock,
      desc: 'Week 1 t.e.m. 12'
    },
    {
      id: 'deadlines' as TabType,
      label: 'Deadlines & To-Do',
      icon: CheckSquare,
      badge: pendingDeadlinesCount > 0 ? pendingDeadlinesCount : undefined,
      desc: 'Aftelling & opdrachten'
    },
    {
      id: 'matrix' as TabType,
      label: 'Evaluatiematrix (% & Punten)',
      icon: TableProperties,
      desc: 'PE vs Eindexamens'
    },
    {
      id: 'files' as TabType,
      label: 'Geüploade Bestanden (9)',
      icon: FileText,
      desc: 'OCR & scans uit Toledo'
    }
  ];

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-white text-indigo-700'
                        : 'bg-rose-500 text-white animate-pulse'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
