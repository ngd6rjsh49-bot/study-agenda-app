import React, { useState, useEffect } from 'react';
import { AgendaItem, Course, UploadedFileRecord, EventCategory } from './types';
import { ACADEMIC_WEEKS, INITIAL_COURSES, INITIAL_AGENDA_ITEMS, INITIAL_FILES } from './data/initialData';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { CourseFilterBar } from './components/CourseFilterBar';
import { YearOverview } from './components/YearOverview';
import { MonthCalendar } from './components/MonthCalendar';
import { WeekSchedule } from './components/WeekSchedule';
import { DeadlineTracker } from './components/DeadlineTracker';
import { EvaluationMatrix } from './components/EvaluationMatrix';
import { FileManager } from './components/FileManager';
import { ItemDetailModal, AddItemModal } from './components/ItemModal';
import { ShareModal } from './components/ShareModal';
import { generateICal, downloadFile } from './utils/calendar';

export function App() {
  // Persistence via localStorage: defaults directly to the complete baked-in UCLL 2026-2027 dataset
  const [items, setItems] = useState<AgendaItem[]>(() => {
    const saved = localStorage.getItem('ucll_agenda_items_v3');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved items', e);
      }
    }
    return INITIAL_AGENDA_ITEMS;
  });

  const [files, setFiles] = useState<UploadedFileRecord[]>(() => {
    const saved = localStorage.getItem('ucll_uploaded_files_v3');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved files', e);
      }
    }
    return INITIAL_FILES;
  });

  const [courses] = useState<Course[]>(INITIAL_COURSES);
  const [weeks] = useState(ACADEMIC_WEEKS);

  const [currentTab, setCurrentTab] = useState<TabType>('year');
  const [currentWeekNumber, setCurrentWeekNumber] = useState<number>(7);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'all'>('all');
  const [selectedGroup, setSelectedGroup] = useState<string>('Alle groepen');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [activeItem, setActiveItem] = useState<AgendaItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Sync dark mode class
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Persist items
  useEffect(() => {
    localStorage.setItem('ucll_agenda_items_v3', JSON.stringify(items));
  }, [items]);

  // Persist files
  useEffect(() => {
    localStorage.setItem('ucll_uploaded_files_v3', JSON.stringify(files));
  }, [files]);

  // Filter items
  const filteredItems = items.filter((item) => {
    // Course filter
    if (selectedCourseId && item.courseId !== selectedCourseId) {
      return false;
    }
    // Category filter
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Group filter for Office Tools
    if (item.courseId === 'officetools' && item.group && selectedGroup !== 'Alle groepen') {
      if (item.group !== 'Alle groepen' && !item.group.includes(selectedGroup)) {
        return false;
      }
    }
    // Search term
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description?.toLowerCase().includes(q) || false;
      const matchCourse = item.courseName.toLowerCase().includes(q);
      const matchWeek = item.weekNumber?.toString() === q;
      if (!matchTitle && !matchDesc && !matchCourse && !matchWeek) {
        return false;
      }
    }
    return true;
  });

  // Handlers
  const handleToggleComplete = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleUpdateItem = (updated: AgendaItem) => {
    setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddItem = (newItem: AgendaItem) => {
    setItems((prev) => [newItem, ...prev]);
  };

  const handleAddNewScannedItems = (newItems: AgendaItem[], newFile: UploadedFileRecord) => {
    setItems((prev) => [...newItems, ...prev]);
    setFiles((prev) => [newFile, ...prev]);
    setCurrentTab('year');
  };

  const handleResetToDefault = () => {
    localStorage.removeItem('ucll_agenda_items');
    localStorage.removeItem('ucll_uploaded_files');
    localStorage.removeItem('ucll_agenda_items_v2');
    localStorage.removeItem('ucll_uploaded_files_v2');
    localStorage.removeItem('ucll_agenda_items_v3');
    localStorage.removeItem('ucll_uploaded_files_v3');
    setItems(INITIAL_AGENDA_ITEMS);
    setFiles(INITIAL_FILES);
  };

  const handleExportICal = () => {
    const icsContent = generateICal(filteredItems);
    downloadFile('UCLL_Academische_Jaaragenda_2026-2027.ics', icsContent, 'text/calendar;charset=utf-8');
  };

  const pendingDeadlinesCount = items.filter(
    (i) => (i.category === 'deadline' || i.category === 'exam' || i.category === 'test_pe') && !i.completed
  ).length;

  const totalDeadlines = items.filter((i) => i.category === 'deadline').length;
  const totalExams = items.filter((i) => i.category === 'exam' || i.category === 'test_pe').length;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-zinc-900">
      {/* Header */}
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onOpenUpload={() => setCurrentTab('files')}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenShare={() => setIsShareModalOpen(true)}
        onExportICal={handleExportICal}
        isDark={isDark}
        onToggleDark={() => setIsDark(!isDark)}
        totalDeadlines={totalDeadlines}
        totalExams={totalExams}
        totalCourses={courses.length}
        pendingDeadlinesCount={pendingDeadlinesCount}
      />

      {/* Primary Navigation Tabs */}
      <Navigation
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        pendingDeadlinesCount={pendingDeadlinesCount}
      />

      {/* Filter Bar */}
      {(currentTab === 'year' || currentTab === 'month' || currentTab === 'week' || currentTab === 'deadlines') && (
        <CourseFilterBar
          courses={courses}
          selectedCourseId={selectedCourseId}
          onSelectCourse={setSelectedCourseId}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedGroup={selectedGroup}
          onSelectGroup={setSelectedGroup}
        />
      )}

      {/* Main Tab Views */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {currentTab === 'year' && (
          <YearOverview
            weeks={weeks}
            items={filteredItems}
            courses={courses}
            onSelectWeek={(w) => {
              setCurrentWeekNumber(w);
              setCurrentTab('week');
            }}
            onSelectItem={setActiveItem}
            onToggleComplete={handleToggleComplete}
          />
        )}

        {currentTab === 'deadlines' && (
          <DeadlineTracker
            items={filteredItems}
            courses={courses}
            onToggleComplete={handleToggleComplete}
            onSelectItem={setActiveItem}
          />
        )}

        {currentTab === 'week' && (
          <WeekSchedule
            currentWeekNumber={currentWeekNumber}
            onSelectWeek={setCurrentWeekNumber}
            weeks={weeks}
            items={filteredItems}
            courses={courses}
            onToggleComplete={handleToggleComplete}
            onSelectItem={setActiveItem}
            selectedGroup={selectedGroup}
          />
        )}

        {currentTab === 'month' && (
          <MonthCalendar
            items={filteredItems}
            courses={courses}
            weeks={weeks}
            onSelectItem={setActiveItem}
          />
        )}

        {currentTab === 'matrix' && (
          <EvaluationMatrix courses={courses} />
        )}

        {currentTab === 'files' && (
          <FileManager
            files={files}
            onAddNewItems={handleAddNewScannedItems}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 py-5 transition-colors no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              UCLL Academische Planning
            </span>
            <span>·</span>
            <span>Academiejaar 2026–2027</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsShareModalOpen(true)}
              className="text-zinc-800 dark:text-zinc-200 font-semibold hover:underline cursor-pointer"
            >
              Delen met vriend
            </button>
            <span>·</span>
            <button
              onClick={handleExportICal}
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:underline cursor-pointer"
            >
              Export .ics
            </button>
            <span>·</span>
            <button
              onClick={() => window.print()}
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:underline cursor-pointer"
            >
              Afdrukken
            </button>
            <span>·</span>
            <button
              onClick={handleResetToDefault}
              className="text-red-500 hover:text-red-600 hover:underline cursor-pointer"
              title="Herstel alle beginwaarden uit de Toledo bestanden"
            >
              Reset standaardplanning
            </button>
          </div>
        </div>
      </footer>

      {/* Item Detail & Edit Modal */}
      <ItemDetailModal
        item={activeItem}
        courses={courses}
        onClose={() => setActiveItem(null)}
        onUpdateItem={handleUpdateItem}
        onDeleteItem={handleDeleteItem}
      />

      {/* Add Item Modal */}
      <AddItemModal
        isOpen={isAddModalOpen}
        courses={courses}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddItem}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        onResetToDefault={handleResetToDefault}
        zipPath="/Users/niel/.gemini/antigravity/scratch/study-agenda-app/study-agenda-app-ucll.zip"
      />
    </div>
  );
}
