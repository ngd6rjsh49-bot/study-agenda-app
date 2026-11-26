import React from 'react';
import { 
  Calendar, 
  Upload, 
  Plus, 
  Download, 
  Printer, 
  Search, 
  Moon, 
  Sun,
  Share2,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onOpenUpload: () => void;
  onOpenAddModal: () => void;
  onOpenShare: () => void;
  onExportICal: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  totalDeadlines: number;
  totalExams: number;
  totalCourses: number;
  pendingDeadlinesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchTerm,
  onSearchChange,
  onOpenUpload,
  onOpenAddModal,
  onOpenShare,
  onExportICal,
  isDark,
  onToggleDark,
  totalDeadlines,
  totalExams,
  totalCourses,
  pendingDeadlinesCount
}) => {
  return (
    <header className="bg-white dark:bg-zinc-950 border-b border-zinc-200/80 dark:border-zinc-800/80 sticky top-0 z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Logo & Academic Title */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center font-mono font-bold text-sm shadow-xs shrink-0">
              U
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  UCLL Academische Planning
                </h1>
                <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400">
                  2026–2027
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                5 vakken · {totalDeadlines} deadlines · {totalExams} evaluatiemomenten
              </p>
            </div>
          </div>

          {/* Search & Actions Bar */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Live Search with keyboard hint */}
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Zoek toets, deadline, vak..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-8 pr-8 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-300 transition"
              />
              <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono font-semibold px-1 py-0.5 rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-400">
                /
              </kbd>
            </div>

            {/* Share Button */}
            <button
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 shadow-xs transition active:scale-95 cursor-pointer"
              title="Deel met studiegenoot of exporteer naar Netlify"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Delen</span>
            </button>

            {/* Upload Button */}
            <button
              onClick={onOpenUpload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition cursor-pointer"
              title="Upload extra documenten of inspecteer Toledo scans"
            >
              <Upload className="w-3.5 h-3.5 text-zinc-500" />
              <span>Bestanden</span>
            </button>

            {/* Add Manual Event */}
            <button
              onClick={onOpenAddModal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition cursor-pointer"
              title="Voeg handmatig een gebeurtenis of taak toe"
            >
              <Plus className="w-3.5 h-3.5 text-zinc-500" />
              <span className="hidden sm:inline">Nieuw</span>
            </button>

            {/* iCal Export */}
            <button
              onClick={onExportICal}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition cursor-pointer"
              title="Synchroniseer met Apple Agenda / Google Agenda (.ics)"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Print Button */}
            <button
              onClick={() => window.print()}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition cursor-pointer"
              title="Printbare planning genereren"
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onToggleDark}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition cursor-pointer"
              title={isDark ? 'Lichte weergave' : 'Donkere weergave'}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-600" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
