import { useMemo, useState } from 'react';
import { RotateCcw, Undo2, Info } from 'lucide-react';
import { DHIKR_LIST, type Language, type TranslationDict } from '../i18n/translations';
import { useLocalStorage } from '../hooks/useLocalStorage';

const REHAL_IMAGE = '/src/assets/images/masjid_rehal_light_1798303053501.jpg';

interface TasbeehState {
  selectedId: string;
  count: number;
  target: number; // 0 = open / free mode
  totalById: Record<string, number>;
}

interface TasbeehViewProps {
  language: Language;
  t: TranslationDict;
}

const TARGET_OPTIONS = [33, 99, 100, 0];

export function TasbeehView({ language, t }: TasbeehViewProps) {
  const [state, setState] = useLocalStorage<TasbeehState>('nmk_tasbeeh_v1', {
    selectedId: DHIKR_LIST[0].id,
    count: 0,
    target: DHIKR_LIST[0].defaultTarget,
    totalById: {},
  });
  const [imgError, setImgError] = useState(false);

  const activeDhikr = useMemo(
    () => DHIKR_LIST.find((d) => d.id === state.selectedId) ?? DHIKR_LIST[0],
    [state.selectedId]
  );

  const cycleNumber = state.target > 0 ? Math.floor(state.count / state.target) + 1 : 1;
  const displayInCycle = state.target > 0 ? state.count % state.target : state.count;
  const isJustCompleted = state.target > 0 && state.count > 0 && state.count % state.target === 0;
  const progress =
    state.target > 0 ? (isJustCompleted ? 1 : displayInCycle / state.target) : 0;

  const radius = 98;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const lifetimeTotal = useMemo(
    () => Object.values(state.totalById).reduce((sum, n) => sum + n, 0),
    [state.totalById]
  );

  function handleIncrement() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(14);
    }
    setState((prev) => ({
      ...prev,
      count: prev.count + 1,
      totalById: {
        ...prev.totalById,
        [prev.selectedId]: (prev.totalById[prev.selectedId] ?? 0) + 1,
      },
    }));
  }

  function handleUndo() {
    if (state.count <= 0) return;
    setState((prev) => ({
      ...prev,
      count: Math.max(0, prev.count - 1),
      totalById: {
        ...prev.totalById,
        [prev.selectedId]: Math.max(0, (prev.totalById[prev.selectedId] ?? 0) - 1),
      },
    }));
  }

  function handleReset() {
    setState((prev) => ({
      ...prev,
      count: 0,
    }));
  }

  function handleSelectDhikr(id: string) {
    const item = DHIKR_LIST.find((d) => d.id === id);
    if (!item) return;
    setState((prev) => ({
      ...prev,
      selectedId: id,
      count: 0,
      target: item.defaultTarget,
    }));
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-1.5">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
          {t.tasbeeh.title}
        </h1>
        <p className="text-sm sm:text-base text-[#55615E] dark:text-[#A0ADA9] max-w-2xl">
          {t.tasbeeh.subtitle}
        </p>
      </div>

      {/* Dhikr selection tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {DHIKR_LIST.map((item) => {
          const isSelected = item.id === activeDhikr.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectDhikr(item.id)}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143] ${
                isSelected
                  ? 'bg-[#0F5143] dark:bg-[#2F7D6C] text-white'
                  : 'bg-white dark:bg-[#15201E] border border-stone-200/80 dark:border-stone-800 text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]'
              }`}
            >
              {item.transliteration}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Counter Panel */}
        <section className="lg:col-span-7 bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 sm:p-8 flex flex-col items-center justify-between gap-6">
          <div className="text-center space-y-2">
            <p className="text-3xl sm:text-4xl font-semibold text-[#1C2422] dark:text-[#EEF2F0] leading-relaxed" dir="rtl" lang="ar">
              {activeDhikr.arabic}
            </p>
            <p className="text-sm font-medium text-[#0F5143] dark:text-[#4EA894]">
              {activeDhikr.transliteration}
            </p>
            <p className="text-xs sm:text-sm text-[#64706D] dark:text-[#8F9D99]">
              {activeDhikr.meaning[language]}
            </p>
          </div>

          {/* Interactive Tap Ring */}
          <button
            type="button"
            onClick={handleIncrement}
            aria-label={t.tasbeeh.tapToCount}
            className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full flex items-center justify-center active:scale-[0.97] transition-transform duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F5143]/30"
          >
            <svg viewBox="0 0 220 220" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle
                cx="110"
                cy="110"
                r={radius}
                className="fill-stone-50 dark:fill-[#0E1615] stroke-stone-200 dark:stroke-stone-800"
                strokeWidth="8"
              />
              {state.target > 0 && (
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="stroke-[#0F5143] dark:stroke-[#4EA894] transition-[stroke-dashoffset] duration-150 ease-out"
                />
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
              <span className="text-5xl sm:text-6xl font-semibold tabular-nums text-[#1C2422] dark:text-[#EEF2F0]">
                {state.target > 0 ? (isJustCompleted ? state.target : displayInCycle) : state.count}
              </span>
              <span className="text-xs text-[#64706D] dark:text-[#8F9D99] font-medium">
                {isJustCompleted
                  ? t.tasbeeh.completedCycle
                  : state.target > 0
                    ? `/ ${state.target} · ${t.tasbeeh.cycle} ${cycleNumber}`
                    : t.tasbeeh.tapToCount}
              </span>
            </div>
          </button>

          {/* Target switcher & actions */}
          <div className="w-full space-y-4 pt-4 border-t border-stone-100 dark:border-stone-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#64706D] dark:text-[#8F9D99]">{t.tasbeeh.target}</span>
              <div className="inline-flex items-center p-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">
                {TARGET_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, target: opt, count: 0 }))}
                    className={`min-h-[34px] px-3 text-xs font-semibold rounded-md transition-colors ${
                      state.target === opt
                        ? 'bg-white dark:bg-[#192624] text-[#0F5143] dark:text-[#4EA894] shadow-sm'
                        : 'text-[#55615E] dark:text-[#A0ADA9]'
                    }`}
                  >
                    {opt === 0 ? t.tasbeeh.freeMode : opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-[#64706D] dark:text-[#8F9D99] tabular-nums">
                {t.tasbeeh.totalSaved}: <span className="font-semibold text-[#1C2422] dark:text-[#EEF2F0]">{lifetimeTotal.toLocaleString()}</span>
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={state.count === 0}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40"
                >
                  <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.tasbeeh.undo}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={state.count === 0}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.tasbeeh.reset}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet imagery + Honest content scope note */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-2xl min-h-[260px] flex-1 bg-[#182422]">
            {!imgError ? (
              <img
                src={REHAL_IMAGE}
                alt="Hand-carved wooden rehal in morning light"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F5143] to-[#1A2926]" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081613]/80 via-transparent to-transparent"
            />
          </div>

          <div className="bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-5 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#9A7638] dark:text-[#C9A461] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                {t.tasbeeh.noteTitle}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#55615E] dark:text-[#A0ADA9]">
                {t.tasbeeh.noteBody}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
