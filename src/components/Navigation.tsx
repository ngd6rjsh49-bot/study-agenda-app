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
      label: 'Overzicht & Tijdlijn',
      icon: CalendarRange
    },
    {
      id: 'deadlines' as TabType,
      label: 'Deadlines & Toetsen',
      icon: CheckSquare,
      badge: pendingDeadlinesCount > 0 ? pendingDeadlinesCount : undefined
    },
    {
      id: 'week' as TabType,
      label: 'Wekelijks Rooster',
      icon: Clock
    },
    {
      id: 'month' as TabType,
      label: 'Maandkalender',
      icon: CalendarIcon
    },
    {
      id: 'matrix' as TabType,
      label: 'Evaluatiematrix & Punten',
      icon: TableProperties
    },
    {
      id: 'files' as TabType,
      label: 'Toledo Documenten',
      icon: FileText
    }
  ];

  return (
    <nav className="bg-white dark:bg-zinc-950 border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 sm:space-x-1.5 overflow-x-auto py-2 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100/80 dark:hover:bg-zinc-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white dark:text-zinc-900' : 'text-zinc-500'}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full font-mono text-[10px] font-bold ${
                      isActive
                        ? 'bg-red-500 text-white'
                        : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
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
