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
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-900 rounded-xl max-w-lg w-full p-5 shadow-xl border border-zinc-200 dark:border-zinc-800">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Delen met een Studiegenoot
              </h3>
              <p className="text-xs text-zinc-500 font-mono">
                Inclusief alle 5 UCLL-vakken en deadlines
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content options */}
        <div className="py-4 space-y-3 text-xs">
          
          {/* Note */}
          <div className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 text-zinc-700 dark:text-zinc-300">
            <strong>Onafhankelijke opslag:</strong> Wijzigingen die je studiegenoot maakt worden lokaal in zijn/haar eigen browser bewaard. Jouw planning blijft onaangetast.
          </div>

          {/* Option 1: Netlify Drop */}
          <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-zinc-100">
                <Globe className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                <span>Optie 1: Netlify Drop</span>
              </div>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                Aanbevolen
              </span>
            </div>
            <p className="text-zinc-500 leading-relaxed">
              Sleep het zip-bestand of de <code>dist</code>-map direct naar{' '}
              <a 
                href="https://app.netlify.com/drop" 
                target="_blank" 
                rel="noreferrer" 
                className="text-zinc-900 dark:text-zinc-100 font-bold underline inline-flex items-center gap-0.5"
              >
                app.netlify.com/drop <ExternalLink className="w-3 h-3" />
              </a>.
            </p>
          </div>

          {/* Option 2: AirDrop or WhatsApp */}
          <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-zinc-100">
              <FolderArchive className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
              <span>Optie 2: Zip versturen via AirDrop of WhatsApp</span>
            </div>
            <p className="text-zinc-500 leading-relaxed">
              Stuur <code>study-agenda-app-ucll.zip</code> door. Uitpakken en dubbelklikken op <code>index.html</code> om offline te gebruiken.
            </p>
          </div>

          {/* Local Link Copy */}
          <div className="flex items-center justify-between p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/40">
            <div>
              <div className="font-semibold text-zinc-800 dark:text-zinc-200">Live Web URL</div>
              <div className="text-zinc-400 text-[10px] font-mono truncate max-w-xs">{window.location.href}</div>
            </div>
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Gekopieerd' : 'Kopieer'}</span>
            </button>
          </div>

          {/* Reset */}
          <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <span className="text-zinc-400">Data herstellen?</span>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{resetDone ? 'Gereset!' : 'Reset naar standaardplanning'}</span>
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 cursor-pointer"
          >
            Sluiten
          </button>
        </div>

      </div>
    </div>
  );
};
