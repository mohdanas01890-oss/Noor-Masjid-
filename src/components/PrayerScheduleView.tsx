import { useMemo, useState } from 'react';
import { RefreshCw, AlertTriangle, Edit3, Check, X } from 'lucide-react';
import type { Language, PrayerKey, TranslationDict } from '../i18n/translations';
import {
  type AsrSchool,
  type JamaatOverrides,
  type LocationConfig,
  type PrayerTimingsResponse,
  PRAYER_ORDER,
  SALAH_WITH_JAMAAT,
  CALCULATION_METHODS,
  computeNextPrayer,
  formatCountdown,
  formatTimeDisplay,
  isSameCalendarDay,
  isValidHHMM,
} from '../utils/prayerTimes';

const HERO_IMAGE = '/src/assets/images/masjid_hero_dawn_1798303052593.jpg';
const LANTERN_IMAGE = '/src/assets/images/masjid_lantern_dusk_1798303053459.jpg';

interface PrayerScheduleViewProps {
  t: TranslationDict;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  location: LocationConfig;
  school: AsrSchool;
  onChangeSchool: (school: AsrSchool) => void;
  method: number;
  use24Hour: boolean;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  now: Date;
  data: PrayerTimingsResponse | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  jamaatOverrides: JamaatOverrides;
  onSaveJamaat: (overrides: JamaatOverrides) => void;
  gpsStatusMessage: string | null;
}

export function PrayerScheduleView({
  t,
  language,
  onChangeLanguage,
  location,
  school,
  onChangeSchool,
  method,
  use24Hour,
  selectedDate,
  onSelectDate,
  now,
  data,
  loading,
  error,
  onRetry,
  jamaatOverrides,
  onSaveJamaat,
  gpsStatusMessage,
}: PrayerScheduleViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [lanternImgError, setLanternImgError] = useState(false);
  const [editingJamaat, setEditingJamaat] = useState(false);
  const [draftOverrides, setDraftOverrides] = useState<JamaatOverrides>(jamaatOverrides);
  const [draftError, setDraftError] = useState<string | null>(null);

  const isViewingToday = isSameCalendarDay(selectedDate, now);

  const nextPrayer = useMemo(() => {
    if (!data || !isViewingToday) return null;
    return computeNextPrayer(data.timings, now);
  }, [data, isViewingToday, now]);

  const dateStrip = useMemo(() => {
    const items: Date[] = [];
    for (let offset = -1; offset <= 5; offset++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      items.push(d);
    }
    return items;
  }, [now]);

  const activeMethodLabel = useMemo(() => {
    const found = CALCULATION_METHODS.find((m) => m.id === method);
    return found ? found.label[language] : data?.methodName ?? '';
  }, [method, language, data?.methodName]);

  const hasAnyJamaatOverride = useMemo(() => {
    return SALAH_WITH_JAMAAT.some((key) => Boolean(jamaatOverrides[key as keyof JamaatOverrides]?.trim()));
  }, [jamaatOverrides]);

  const currentLocalTimeFormatted = useMemo(() => {
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return formatTimeDisplay(`${hh}:${mm}`, use24Hour);
  }, [now, use24Hour]);

  function openJamaatEditor() {
    setDraftOverrides({ ...jamaatOverrides });
    setDraftError(null);
    setEditingJamaat(true);
  }

  function handleSaveDraft() {
    const cleaned: JamaatOverrides = {};
    for (const key of SALAH_WITH_JAMAAT) {
      const val = (draftOverrides[key as keyof JamaatOverrides] ?? '').trim();
      if (val && !isValidHHMM(val)) {
        setDraftError(`${t.prayers[key]}: HH:MM (24h)`);
        return;
      }
      if (val) {
        cleaned[key as keyof JamaatOverrides] = val;
      }
    }
    onSaveJamaat(cleaned);
    setEditingJamaat(false);
    setDraftError(null);
  }

  function getRowStatus(key: PrayerKey): 'current' | 'next' | 'passed' | 'future' {
    if (!nextPrayer || !isViewingToday) return 'future';
    if (nextPrayer.nextKey === key && !nextPrayer.isTomorrow) return 'next';
    if (nextPrayer.currentKey === key && !nextPrayer.isTomorrow) return 'current';
    const nextIdx = nextPrayer.isTomorrow ? PRAYER_ORDER.length : PRAYER_ORDER.indexOf(nextPrayer.nextKey);
    const rowIdx = PRAYER_ORDER.indexOf(key);
    return rowIdx < nextIdx ? 'passed' : 'future';
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Compact Workspace Controls: Language + Asr School */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#55615E] dark:text-[#A3B0AC]">
          <span className="font-medium text-[#1C2422] dark:text-[#EEF2F0]">{location.name}</span>
          <span aria-hidden="true">·</span>
          <span>{school === 1 ? t.hero.schoolHanafi : t.hero.schoolShafii}</span>
          <span aria-hidden="true">·</span>
          <span>{t.hero.guestNote}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Language segmented control */}
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center p-1 rounded-lg bg-stone-200/70 dark:bg-stone-800/80"
          >
            {(
              [
                { code: 'en', label: 'EN' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'ur', label: 'اردو' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLanguage(opt.code)}
                className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143] ${
                  language === opt.code
                    ? 'bg-white dark:bg-[#192624] text-[#0F5143] dark:text-[#4EA894] shadow-sm'
                    : 'text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Hanafi / Standard Asr toggle */}
          <div
            role="group"
            aria-label="Asr school selector"
            className="inline-flex items-center p-1 rounded-lg bg-stone-200/70 dark:bg-stone-800/80"
          >
            <button
              type="button"
              onClick={() => onChangeSchool(1)}
              className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143] ${
                school === 1
                  ? 'bg-white dark:bg-[#192624] text-[#0F5143] dark:text-[#4EA894] shadow-sm'
                  : 'text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]'
              }`}
            >
              {t.hero.schoolHanafi}
            </button>
            <button
              type="button"
              onClick={() => onChangeSchool(0)}
              className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143] ${
                school === 0
                  ? 'bg-white dark:bg-[#192624] text-[#0F5143] dark:text-[#4EA894] shadow-sm'
                  : 'text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]'
              }`}
            >
              {t.hero.schoolShafii}
            </button>
          </div>
        </div>
      </div>

      {gpsStatusMessage && (
        <p className="text-xs sm:text-sm text-[#0F5143] dark:text-[#4EA894] font-medium" role="status">
          {gpsStatusMessage}
        </p>
      )}

      {/* Main 2-column balanced split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Hero Dawn Visual + Live Countdown */}
        <section className="lg:col-span-5 relative overflow-hidden rounded-2xl min-h-[340px] lg:min-h-[460px] flex flex-col justify-between bg-[#102622]">
          {!heroImgError ? (
            <img
              src={HERO_IMAGE}
              alt="Noor Masjid Kureni courtyard at dawn"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F5143] via-[#133A32] to-[#0B1D1A]" />
          )}

          {/* Measured scrim for crisp WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081613]/92 via-[#0A1F1B]/45 to-[#081613]/50"
          />

          <div className="relative z-10 p-6 sm:p-7 flex items-start justify-between gap-4 text-white">
            <div className="space-y-1">
              <p className="text-xs font-medium text-white/80 tracking-wide">
                {data?.hijriDate || '—'}
              </p>
              <p className="text-sm text-white/90">
                {data?.gregorianDate ||
                  selectedDate.toLocaleDateString(language === 'hi' ? 'hi-IN' : language === 'ur' ? 'ur-PK' : 'en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
              </p>
            </div>
            <div className="text-end">
              <p className="text-xs text-white/75">{t.hero.currentTime}</p>
              <p className="text-base sm:text-lg font-semibold tabular-nums tracking-tight">{currentLocalTimeFormatted}</p>
            </div>
          </div>

          <div className="relative z-10 p-6 sm:p-7 text-white space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#E5C88B]">
                {nextPrayer ? t.hero.nextPrayer : t.schedule.title}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
                {nextPrayer ? t.prayers[nextPrayer.nextKey] : t.appName}
              </h1>
              {nextPrayer && data && (
                <p className="text-lg text-white/90 tabular-nums">
                  {formatTimeDisplay(data.timings[nextPrayer.nextKey], use24Hour)}
                </p>
              )}
            </div>

            {nextPrayer && (
              <div className="pt-4 border-t border-white/20 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-white/75">{t.hero.timeRemaining}</p>
                  <p className="text-3xl sm:text-4xl font-semibold tabular-nums tracking-tight leading-none mt-1">
                    {formatCountdown(nextPrayer.secondsRemaining)}
                  </p>
                </div>
                <p className="text-xs text-white/80 text-end max-w-[160px]">
                  {location.latitude.toFixed(4)}°, {location.longitude.toFixed(4)}°
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Daily Prayer Timetable Card */}
        <section className="lg:col-span-7 bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-5 sm:p-7 flex flex-col justify-between">
          <div>
            {/* Header + Edit Jamaat action */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                  {t.schedule.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#55615E] dark:text-[#A0ADA9] mt-1">
                  {t.schedule.methodPrefix}: {activeMethodLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={openJamaatEditor}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143]"
              >
                <Edit3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.schedule.editJamaat}</span>
              </button>
            </div>

            {/* Horizontal 7-day selector */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-2 border-b border-stone-200/70 dark:border-stone-800">
              {dateStrip.map((day) => {
                const isSelected = isSameCalendarDay(day, selectedDate);
                const isToday = isSameCalendarDay(day, now);
                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    onClick={() => onSelectDate(day)}
                    className={`min-w-[54px] min-h-[56px] px-2.5 py-2 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143] ${
                      isSelected
                        ? 'bg-[#0F5143] dark:bg-[#2F7D6C] text-white'
                        : 'hover:bg-stone-100 dark:hover:bg-stone-800/70 text-[#55615E] dark:text-[#A0ADA9]'
                    }`}
                  >
                    <span className={`text-[11px] font-medium ${isSelected ? 'text-white/85' : ''}`}>
                      {isToday ? t.hero.today : t.weekdaysShort[day.getDay()]}
                    </span>
                    <span className={`text-sm font-semibold tabular-nums ${isSelected ? 'text-white' : 'text-[#1C2422] dark:text-[#EEF2F0]'}`}>
                      {day.getDate()}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Table Column Header */}
            <div className="grid grid-cols-12 px-3 py-2 text-xs font-medium text-[#64706D] dark:text-[#8F9D99]">
              <span className="col-span-5">{t.nav.prayers}</span>
              <span className="col-span-4 text-end">{t.schedule.calculated}</span>
              <span className="col-span-3 text-end">{t.schedule.jamaat}</span>
            </div>

            {/* Content States */}
            {loading && !data ? (
              <div className="py-12 text-center space-y-2">
                <RefreshCw className="w-5 h-5 mx-auto animate-spin text-[#0F5143] dark:text-[#4EA894]" aria-hidden="true" />
                <p className="text-sm text-[#55615E] dark:text-[#A0ADA9]">{t.schedule.loading}</p>
              </div>
            ) : error && !data ? (
              <div className="py-8 px-4 rounded-xl bg-stone-50 dark:bg-[#101A18] text-center space-y-3 my-2">
                <AlertTriangle className="w-6 h-6 mx-auto text-[#9A7638] dark:text-[#C9A461]" aria-hidden="true" />
                <div className="space-y-1 max-w-md mx-auto">
                  <h3 className="text-sm font-semibold text-[#1C2422] dark:text-[#EEF2F0]">{t.schedule.errorTitle}</h3>
                  <p className="text-xs sm:text-sm text-[#55615E] dark:text-[#A0ADA9]">{t.schedule.errorBody}</p>
                </div>
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#0F5143] hover:bg-[#0B4034] rounded-lg transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.schedule.retry}</span>
                </button>
              </div>
            ) : (
              <div className="divide-y divide-stone-100 dark:divide-stone-800/80">
                {PRAYER_ORDER.map((key) => {
                  const status = getRowStatus(key);
                  const isNext = status === 'next';
                  const isCurrent = status === 'current';
                  const isSunrise = key === 'Sunrise';
                  const rawJamaat = !isSunrise ? jamaatOverrides[key as keyof JamaatOverrides] : undefined;

                  return (
                    <div
                      key={key}
                      className={`grid grid-cols-12 items-center px-3 py-3.5 sm:py-4 rounded-xl transition-colors ${
                        isNext
                          ? 'bg-[#0F5143]/[0.07] dark:bg-[#4EA894]/[0.12]'
                          : isCurrent
                            ? 'bg-stone-50 dark:bg-stone-800/40'
                            : ''
                      }`}
                    >
                      <div className="col-span-5 flex flex-col">
                        <span
                          className={`text-sm sm:text-base font-semibold ${
                            isNext
                              ? 'text-[#0F5143] dark:text-[#4EA894]'
                              : status === 'passed'
                                ? 'text-[#6A7673] dark:text-[#84928E]'
                                : 'text-[#1C2422] dark:text-[#EEF2F0]'
                          }`}
                        >
                          {t.prayers[key]}
                        </span>
                        <span className="text-xs text-[#64706D] dark:text-[#8F9D99]">
                          {t.prayerSub[key]}
                          {isNext ? ` · ${t.schedule.next}` : isCurrent ? ` · ${t.schedule.current}` : ''}
                        </span>
                      </div>

                      <div
                        className={`col-span-4 text-end text-sm sm:text-base tabular-nums font-semibold ${
                          isNext
                            ? 'text-[#0F5143] dark:text-[#4EA894]'
                            : status === 'passed'
                              ? 'text-[#6A7673] dark:text-[#84928E]'
                              : 'text-[#1C2422] dark:text-[#EEF2F0]'
                        }`}
                      >
                        {data ? formatTimeDisplay(data.timings[key], use24Hour) : '—'}
                      </div>

                      <div className="col-span-3 text-end text-sm sm:text-base tabular-nums font-medium text-[#55615E] dark:text-[#B1BDB9]">
                        {isSunrise ? '—' : rawJamaat ? formatTimeDisplay(rawJamaat, use24Hour) : '—'}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {loading && data && (
            <p className="text-xs text-[#64706D] dark:text-[#8F9D99] mt-3 flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3 animate-spin" aria-hidden="true" />
              <span>{t.schedule.loading}</span>
            </p>
          )}
          {!hasAnyJamaatOverride && !loading && (
            <p className="text-xs text-[#64706D] dark:text-[#8F9D99] mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/80">
              {t.schedule.jamaatHelp}
            </p>
          )}
        </section>
      </div>

      {/* Prayer-Time Caution + Architectural Rest Strip */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-8 bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#9A7638]/12 dark:bg-[#C9A461]/15 flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5 text-[#9A7638] dark:text-[#C9A461]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
              {t.schedule.cautionTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[#55615E] dark:text-[#A3B0AC] max-w-2xl">
              {t.schedule.cautionBody}
            </p>
          </div>
        </div>

        <div className="md:col-span-4 relative overflow-hidden rounded-2xl min-h-[140px] bg-[#132925]">
          {!lanternImgError ? (
            <img
              src={LANTERN_IMAGE}
              alt="Brass masjid lantern at dusk"
              referrerPolicy="no-referrer"
              onError={() => setLanternImgError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F5143] to-[#172826]" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081613]/85 via-[#081613]/20 to-transparent"
          />
          <div className="relative z-10 h-full p-5 flex items-end">
            <p className="text-sm font-medium text-white/95">
              {t.appName}
            </p>
          </div>
        </div>
      </div>

      {/* Local Jamaat Override Modal / Bottom Sheet */}
      {editingJamaat && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="jamaat-dialog-title"
        >
          <div className="w-full sm:max-w-md bg-white dark:bg-[#15201E] rounded-t-3xl sm:rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xl p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="w-10 h-1 bg-stone-300 dark:bg-stone-700 rounded-full mx-auto sm:hidden" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="jamaat-dialog-title" className="font-display text-xl font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                  {t.schedule.editJamaat}
                </h3>
                <p className="text-xs sm:text-sm text-[#55615E] dark:text-[#A0ADA9] mt-1">
                  {t.schedule.jamaatHelp}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingJamaat(false)}
                aria-label={t.schedule.cancel}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#55615E] dark:text-[#A0ADA9] hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {SALAH_WITH_JAMAAT.map((key) => (
                <div key={key} className="flex items-center justify-between gap-4">
                  <label htmlFor={`jamaat-${key}`} className="text-sm font-medium text-[#1C2422] dark:text-[#EEF2F0]">
                    {t.prayers[key]}
                  </label>
                  <input
                    id={`jamaat-${key}`}
                    type="time"
                    value={draftOverrides[key as keyof JamaatOverrides] ?? ''}
                    onChange={(e) =>
                      setDraftOverrides((prev) => ({
                        ...prev,
                        [key]: e.target.value,
                      }))
                    }
                    className="min-h-[44px] w-36 px-3 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#0E1615] text-sm tabular-nums text-[#1C2422] dark:text-[#EEF2F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143]"
                  />
                </div>
              ))}
            </div>

            {draftError && (
              <p className="text-xs font-medium text-red-700 dark:text-red-400">{draftError}</p>
            )}

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-stone-800">
              <button
                type="button"
                onClick={() => setDraftOverrides({})}
                className="min-h-[44px] px-3 text-xs font-medium text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]"
              >
                {t.schedule.clearOverrides}
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingJamaat(false)}
                  className="min-h-[44px] px-4 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  {t.schedule.cancel}
                </button>
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 text-xs font-semibold rounded-lg bg-[#0F5143] hover:bg-[#0B4034] text-white"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{t.schedule.saveJamaat}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
