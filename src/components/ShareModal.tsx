import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  Globe, 
  FolderArchive, 
  RotateCcw, 
  Check, 
  Copy, 
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Send
} from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetToDefault: () => void;
  zipPath: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  onResetToDefault,
  zipPath
}) => {
  if (!isOpen) return null;

  const [copied, setCopied] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm('Weet je zeker dat je alle data wilt resetten naar de officiële UCLL 2026-2027 standaardplanning?')) {
      onResetToDefault();
      setResetDone(true);
      setTimeout(() => {
        setResetDone(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Delen met een Studiegenoot
              </h3>
              <p className="text-xs text-slate-500">
                Inclusief alle ingebouwde UCLL-deadlines 2026–2027
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content options */}
        <div className="py-4 space-y-4">
          
          {/* Feature Highlight */}
          <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 flex items-start gap-3 text-xs">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-indigo-950 dark:text-indigo-200">
              <strong>Vast ingebouwde data:</strong> Zodra je studiegenoot de app opent, ziet hij/zij direct alle 5 UCLL-vakken, de 12 lesweken, deadlines, examens en evaluatieroosters. Wijzigingen die hij/zij maakt worden in zijn/haar eigen browser opgeslagen via <em>localStorage</em> en overschrijven jouw versie nooit!
            </div>
          </div>

          {/* Option 1: Netlify Drop */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-500" />
                <span className="font-bold text-xs text-slate-900 dark:text-white">
                  Optie 1: Gratis online zetten via Netlify Drop
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Aanbevolen
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Sleep de klaargezette <strong>dist-map</strong> of het zip-bestand direct op{' '}
              <a 
                href="https://app.netlify.com/drop" 
                target="_blank" 
                rel="noreferrer" 
                className="text-indigo-600 dark:text-indigo-400 font-bold underline inline-flex items-center gap-1"
              >
                app.netlify.com/drop <ExternalLink className="w-3 h-3" />
              </a>. Binnen 5 seconden krijgt je studiegenoot een werkende publieke weblink!
            </p>
          </div>

          {/* Option 2: AirDrop or WhatsApp Zip */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
            <div className="flex items-center gap-2">
              <FolderArchive className="w-4 h-4 text-amber-500" />
              <span className="font-bold text-xs text-slate-900 dark:text-white">
                Optie 2: Zip doorsturen via AirDrop of WhatsApp
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Het zip-bestand <code>study-agenda-app-ucll.zip</code> is kant-en-klaar geëxporteerd. Je studiegenoot hoeft het alleen maar uit te pakken en op <code>index.html</code> te dubbelklikken om direct alles offline te gebruiken.
            </p>
            <div className="text-[11px] text-slate-500 font-mono bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-700 break-all select-all">
              {zipPath}
            </div>
          </div>

          {/* Local Link Copy */}
          <div className="flex items-center justify-between p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="text-xs">
              <div className="font-bold text-slate-900 dark:text-white">Lokale testlink kopiëren</div>
              <div className="text-slate-400 text-[11px] truncate max-w-xs">{window.location.href}</div>
            </div>
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Gekopieerd!' : 'Kopiëren'}</span>
            </button>
          </div>

          {/* Reset button */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="text-xs text-slate-500">
              Data per ongeluk gewijzigd?
            </div>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{resetDone ? 'Gereset naar standaard!' : 'Reset naar standaardplanning'}</span>
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
          >
            Sluiten
          </button>
        </div>

      </div>
    </div>
  );
};
