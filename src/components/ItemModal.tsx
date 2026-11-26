import React, { useState } from 'react';
import { AgendaItem, Course, EventCategory, Priority } from '../types';
import { 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  Award, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Edit3,
  Save,
  Layers
} from 'lucide-react';
import { formatDutchDate } from '../utils/calendar';

interface ItemModalProps {
  item: AgendaItem | null;
  courses: Course[];
  onClose: () => void;
  onUpdateItem: (updated: AgendaItem) => void;
  onDeleteItem: (id: string) => void;
}

export const ItemDetailModal: React.FC<ItemModalProps> = ({
  item,
  courses,
  onClose,
  onUpdateItem,
  onDeleteItem
}) => {
  if (!item) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(item.title);
  const [editedDate, setEditedDate] = useState(item.date);
  const [editedTime, setEditedTime] = useState(item.time || '');
  const [editedDescription, setEditedDescription] = useState(item.description || '');
  const [editedLocation, setEditedLocation] = useState(item.location || '');
  const [editedWeight, setEditedWeight] = useState(item.weight || '');
  const [editedCategory, setEditedCategory] = useState<EventCategory>(item.category);

  const course = courses.find((c) => c.id === item.courseId);

  const handleSave = () => {
    onUpdateItem({
      ...item,
      title: editedTitle,
      date: editedDate,
      time: editedTime || undefined,
      description: editedDescription,
      location: editedLocation || undefined,
      weight: editedWeight || undefined,
      category: editedCategory
    });
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: course?.color.hex || '#4f46e5' }}
            />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {item.courseName}
            </span>
            {item.weekNumber && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Lesweek {item.weekNumber}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!isEditing ? (
          <div className="py-4 space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                    item.category === 'deadline'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                      : item.category === 'exam' || item.category === 'test_pe'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                      : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
                  }`}
                >
                  {item.category.replace('_', ' ')}
                </span>
                {item.weight && (
                  <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded">
                    Gewicht: {item.weight}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {item.title}
              </h3>
            </div>

            {item.description && (
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border border-slate-100 dark:border-slate-800">
                {item.description}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Calendar className="w-4 h-4 text-zinc-500 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400">Datum</div>
                  <div className="font-semibold">{formatDutchDate(item.date, { includeYear: true })}</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4 text-zinc-500 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400">Tijdstip / Duur</div>
                  <div className="font-semibold">{item.time || 'Hele dag / Lesblok'}</div>
                </div>
              </div>

              {item.location && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center gap-2 text-slate-600 dark:text-slate-300 col-span-2">
                  <MapPin className="w-4 h-4 text-zinc-500 shrink-0" />
                  <div>
                    <div className="text-[10px] text-slate-400">Locatie & Hulpmiddelen</div>
                    <div className="font-semibold">{item.location}</div>
                  </div>
                </div>
              )}
            </div>

            {item.sourceFile && (
              <div className="text-[11px] text-slate-400 italic">
                Bronbestand: {item.sourceFile}
              </div>
            )}
          </div>
        ) : (
          /* Editing Form */
          <div className="py-4 space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Titel
              </label>
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Datum
                </label>
                <input
                  type="date"
                  value={editedDate}
                  onChange={(e) => setEditedDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Tijd (bv. 23:59)
                </label>
                <input
                  type="text"
                  value={editedTime}
                  onChange={(e) => setEditedTime(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Gewicht / Ponderatie
              </label>
              <input
                type="text"
                value={editedWeight}
                onChange={(e) => setEditedWeight(e.target.value)}
                placeholder="bv. 20% of 15/100"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Beschrijving
              </label>
              <textarea
                rows={3}
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          {!isEditing ? (
            <>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Bewerken</span>
                </button>
                <button
                  onClick={() => {
                    onDeleteItem(item.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Verwijderen</span>
                </button>
              </div>

              <button
                onClick={() => {
                  onUpdateItem({ ...item, completed: !item.completed });
                  onClose();
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm cursor-pointer ${
                  item.completed ? 'bg-slate-700 hover:bg-slate-800' : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{item.completed ? 'Markeer als Openstaand' : 'Markeer als Voltooid'}</span>
              </button>
            </>
          ) : (
            <div className="flex items-center justify-end gap-2 w-full">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              >
                Annuleren
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-zinc-800"
              >
                <Save className="w-4 h-4" />
                <span>Opslaan</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export const AddItemModal: React.FC<{
  isOpen: boolean;
  courses: Course[];
  onClose: () => void;
  onAdd: (item: AgendaItem) => void;
}> = ({ isOpen, courses, onClose, onAdd }) => {
  if (!isOpen) return null;

  const [courseId, setCourseId] = useState(courses[0]?.id || 'projectmanagement');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<EventCategory>('deadline');
  const [date, setDate] = useState('2026-11-20');
  const [time, setTime] = useState('23:59');
  const [weekNumber, setWeekNumber] = useState<number>(8);
  const [description, setDescription] = useState('');
  const [weight, setWeight] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === courseId);
    const newItem: AgendaItem = {
      id: `custom-${Date.now()}`,
      courseId,
      courseName: course?.name || 'Algemeen',
      title,
      category,
      date,
      time: time || undefined,
      weekNumber: weekNumber || null,
      description,
      weight: weight || undefined,
      location: location || undefined,
      priority: category === 'deadline' || category === 'exam' ? 'critical' : 'medium',
      completed: false,
      isCustom: true
    };
    onAdd(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Nieuwe Gebeurtenis of Deadline Toevoegen
          </h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-4 space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Opleidingsonderdeel (Vak)
            </label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Titel / Onderwerp
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="bv. Inleveren tussentijdse analyse, Proefexamen..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Type
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="deadline">🚨 Deadline</option>
                <option value="exam">📝 Examen</option>
                <option value="test_pe">🎯 Permanente Evaluatie</option>
                <option value="homework">✅ To Do / Huiswerk</option>
                <option value="lecture">📚 Lesactiviteit</option>
                <option value="briefing">📢 Briefing</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Lesweek (1-12)
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={weekNumber}
                onChange={(e) => setWeekNumber(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Datum
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Tijdstip
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="bv. 23:59 of 14:00"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Gewicht (optioneel)
              </label>
              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="bv. 15% of /20"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Locatie (optioneel)
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="bv. @campus, Teams..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Beschrijving
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Extra details, instructies of afspraken..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
            >
              Annuleren
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-zinc-800 shadow-sm"
            >
              Toevoegen aan Agenda
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
