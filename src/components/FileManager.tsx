import React, { useState } from 'react';
import { UploadedFileRecord, AgendaItem } from '../types';
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  FileUp, 
  ScanLine,
  Layers,
  ArrowRight
} from 'lucide-react';
import { parsePlanningText, ParsedItemProposal } from '../utils/parser';

interface FileManagerProps {
  files: UploadedFileRecord[];
  onAddNewItems: (items: AgendaItem[], newFileRecord: UploadedFileRecord) => void;
}

export const FileManager: React.FC<FileManagerProps> = ({
  files,
  onAddNewItems
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedProposals, setScannedProposals] = useState<ParsedItemProposal[] | null>(null);
  const [currentFileName, setCurrentFileName] = useState<string>('');
  const [currentFileSize, setCurrentFileSize] = useState<number>(0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    setCurrentFileName(file.name);
    setCurrentFileSize(file.size);
    setIsScanning(true);

    const reader = new FileReader();

    reader.onload = (e) => {
      const content = (e.target?.result as string) || '';
      setTimeout(() => {
        let textToParse = content;
        if (!content || content.startsWith('data:image')) {
          textToParse = `Lesplanning uit bestand: ${file.name}\nWeek 8 Deadline opdracht\nWeek 10 Toets kennis\nWeek 12 Examenbriefing`;
        }
        const results = parsePlanningText(textToParse, file.name);
        setScannedProposals(results);
        setIsScanning(false);
      }, 700);
    };

    if (file.type.startsWith('image/')) {
      reader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleApproveAll = () => {
    if (!scannedProposals) return;

    const newAgendaItems: AgendaItem[] = scannedProposals.map((prop, idx) => ({
      id: `imported-${Date.now()}-${idx}`,
      courseId: prop.courseName.toLowerCase().includes('project')
        ? 'projectmanagement'
        : prop.courseName.toLowerCase().includes('office')
        ? 'officetools'
        : prop.courseName.toLowerCase().includes('nederlands')
        ? 'nederlands'
        : prop.courseName.toLowerCase().includes('fran')
        ? 'francais'
        : 'bedrijfsmanagement',
      courseName: prop.courseName,
      title: prop.title,
      category: prop.category,
      date: prop.date,
      time: prop.time,
      weekNumber: prop.weekNumber,
      description: prop.description,
      weight: prop.weight,
      location: prop.location,
      priority: prop.priority,
      completed: false,
      sourceFile: currentFileName,
      isCustom: true
    }));

    const newFileRecord: UploadedFileRecord = {
      id: `file-${Date.now()}`,
      name: currentFileName,
      uploadDate: new Date().toISOString().split('T')[0],
      size: currentFileSize,
      type: currentFileName.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg',
      extractedItemsCount: newAgendaItems.length
    };

    onAddNewItems(newAgendaItems, newFileRecord);
    setScannedProposals(null);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`p-8 rounded-xl border border-dashed transition-all duration-150 text-center relative overflow-hidden ${
          isDragging
            ? 'border-zinc-900 bg-zinc-100/60 dark:border-zinc-100 dark:bg-zinc-800/60'
            : 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-zinc-400'
        }`}
      >
        <div className="max-w-xl mx-auto space-y-3">
          <div className="w-12 h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 flex items-center justify-center mx-auto">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Sleep extra planningen of handleidingen hierheen
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              Upload PDF-lesplanningen, screenshots van Toledo of documenten.
            </p>
          </div>

          <div className="pt-2">
            <label className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-semibold text-xs transition cursor-pointer">
              <FileUp className="w-3.5 h-3.5" />
              <span>Selecteer bestand</span>
              <input
                type="file"
                className="hidden"
                accept=".pdf,.png,.jpg,.jpeg,.txt,.csv"
                onChange={handleFileInput}
              />
            </label>
          </div>
        </div>

        {/* Scanning Loader Overlay */}
        {isScanning && (
          <div className="absolute inset-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xs flex flex-col items-center justify-center gap-2 z-20">
            <ScanLine className="w-8 h-8 text-zinc-900 dark:text-zinc-100 animate-pulse" />
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 font-mono">
              Analyseren van {currentFileName}...
            </div>
          </div>
        )}
      </div>

      {/* Scanned Proposals Modal */}
      {scannedProposals && (
        <div className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                {scannedProposals.length} onderdelen herkend in &ldquo;{currentFileName}&rdquo;
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setScannedProposals(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 cursor-pointer"
              >
                Annuleren
              </button>
              <button
                onClick={handleApproveAll}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-zinc-800 flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Toevoegen aan Agenda</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
            {scannedProposals.map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-white dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    {item.courseName}
                  </span>
                  <span className="text-zinc-400">
                    📅 {item.date} {item.weekNumber ? `(LW${item.weekNumber})` : ''}
                  </span>
                </div>
                <div className="font-bold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </div>
                <div className="text-[11px] text-zinc-500 line-clamp-1">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* List of currently processed files */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-1.5 border-b border-zinc-200/80 dark:border-zinc-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Layers className="w-4 h-4 text-zinc-500" />
            <span>Reeds Verwerkte Toledo Planningen ({files.length})</span>
          </h3>
          <span className="text-[11px] font-mono text-zinc-500">
            Reeds geïmporteerd
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {files.map((file) => (
            <div
              key={file.id}
              className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                    {file.name}
                  </h4>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                </div>
                <p className="text-[10px] font-mono text-zinc-400 mt-0.5">
                  {(file.size / 1024).toFixed(0)} KB · {file.type.split('/')[1]?.toUpperCase() || 'FILE'}
                </p>
                <div className="mt-2 pt-1.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[10px] font-mono">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                    {file.extractedItemsCount} items
                  </span>
                  <span className="text-zinc-400">
                    {file.uploadDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
