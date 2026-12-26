import { Clock, Compass, CircleDot, SlidersHorizontal } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import type { AppView } from './TopNav';

interface BottomNavProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  t: TranslationDict;
}

export function BottomNav({ activeView, onSelectView, t }: BottomNavProps) {
  const tabs: { id: AppView; label: string; Icon: typeof Clock }[] = [
    { id: 'prayers', label: t.nav.prayers, Icon: Clock },
    { id: 'qibla', label: t.nav.qibla, Icon: Compass },
    { id: 'tasbeeh', label: t.nav.tasbeeh, Icon: CircleDot },
    { id: 'settings', label: t.nav.settings, Icon: SlidersHorizontal },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-stone-200/80 dark:border-stone-800/90 bg-[#F6F5F1]/95 dark:bg-[#0E1615]/95 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-4 h-[60px] items-center">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectView(id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F5143] ${
                isActive
                  ? 'text-[#0F5143] dark:text-[#4EA894]'
                  : 'text-[#5C6865] dark:text-[#96A39F]'
              }`}
            >
              <Icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.3 : 1.75} aria-hidden="true" />
              <span className={`text-[11px] leading-none whitespace-nowrap truncate max-w-[78px] ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
