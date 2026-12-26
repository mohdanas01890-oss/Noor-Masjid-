import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import type { Language } from '../i18n/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';

const COPY: Record<
  Language,
  {
    installBtn: string;
    iosBtn: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    close: string;
    fallbackTitle: string;
    fallbackBody: string;
  }
> = {
  en: {
    installBtn: 'Install App',
    iosBtn: 'Install on iPhone',
    iosTitle: 'Install on iPhone / iPad',
    iosStep1: 'Tap the Share button in Safari.',
    iosStep2: 'Scroll down and tap Add to Home Screen.',
    close: 'Close',
    fallbackTitle: 'Install on Android',
    fallbackBody: 'Open this published link in Chrome on Android and tap Menu (⋮) → Install app / Add to Home screen.',
  },
  hi: {
    installBtn: 'ऐप इंस्टॉल करें',
    iosBtn: 'iPhone पर इंस्टॉल करें',
    iosTitle: 'iPhone / iPad पर इंस्टॉल करें',
    iosStep1: 'Safari में Share बटन दबाएँ।',
    iosStep2: 'नीचे स्क्रॉल करके Add to Home Screen चुनें।',
    close: 'बंद करें',
    fallbackTitle: 'Android पर इंस्टॉल करें',
    fallbackBody: 'प्रकाशित लिंक को Android Chrome में खोलें और Menu (⋮) → Install app / Add to Home screen दबाएँ।',
  },
  ur: {
    installBtn: 'ایپ انسٹال کریں',
    iosBtn: 'iPhone پر انسٹال کریں',
    iosTitle: 'iPhone / iPad پر انسٹال کریں',
    iosStep1: 'Safari میں Share بٹن دبائیں۔',
    iosStep2: 'نیچے جا کر Add to Home Screen منتخب کریں۔',
    close: 'بند کریں',
    fallbackTitle: 'Android پر انسٹال کریں',
    fallbackBody: 'شائع شدہ لنک کو Android Chrome میں کھولیں اور Menu (⋮) → Install app / Add to Home screen دبائیں۔',
  },
};

interface PWAInstallButtonProps {
  language: Language;
  showFallbackNote?: boolean;
}

export function PWAInstallButton({ language, showFallbackNote = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const c = COPY[language];

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F5143] hover:bg-[#0B4034] dark:bg-[#2F7D6C] dark:hover:bg-[#3A907D] text-white transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{c.installBtn}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
        >
          <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{c.iosBtn}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#15201E] border border-stone-200 dark:border-stone-800 p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 id="ios-install-title" className="text-base font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                  {c.iosTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={c.close}
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#55615E] dark:text-[#A0ADA9] hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-sm text-[#55615E] dark:text-[#A0ADA9]">
                <li>{c.iosStep1}</li>
                <li>{c.iosStep2}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[42px] rounded-lg bg-[#0F5143] text-white text-xs font-semibold hover:bg-[#0B4034]"
              >
                {c.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (!showFallbackNote) return null;

  return (
    <div className="rounded-xl bg-stone-50 dark:bg-[#0E1615] border border-stone-200/70 dark:border-stone-800 p-3.5 text-xs text-[#55615E] dark:text-[#A0ADA9] space-y-1">
      <p className="font-semibold text-[#1C2422] dark:text-[#EEF2F0]">{c.fallbackTitle}</p>
      <p className="leading-relaxed">{c.fallbackBody}</p>
    </div>
  );
}
