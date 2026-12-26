import { MapPin } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';

export type AppView = 'prayers' | 'qibla' | 'tasbeeh' | 'settings';

interface TopNavProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onRequestLocation: () => void;
  gpsLoading: boolean;
  t: TranslationDict;
}

export function TopNav({ activeView, onSelectView, onRequestLocation, gpsLoading, t }: TopNavProps) {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'prayers', label: t.nav.prayers },
    { id: 'qibla', label: t.nav.qibla },
    { id: 'tasbeeh', label: t.nav.tasbeeh },
    { id: 'settings', label: t.nav.settings },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-stone-800/90 bg-[#F6F5F1]/90 dark:bg-[#0E1615]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => onSelectView('prayers')}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1C2422] dark:text-[#EEF2F0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143] rounded-md"
        >
          {t.appName}
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143] rounded-sm ${
                  isActive
                    ? 'text-[#0F5143] dark:text-[#4EA894]'
                    : 'text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#0F5143] dark:bg-[#4EA894]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onRequestLocation}
          disabled={gpsLoading}
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 sm:px-4 py-2 text-xs font-semibold text-white bg-[#0F5143] hover:bg-[#0B4034] dark:bg-[#2F7D6C] dark:hover:bg-[#3A907D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5143]"
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{gpsLoading ? '…' : t.nav.useGps}</span>
        </button>
      </div>
    </header>
  );
}
