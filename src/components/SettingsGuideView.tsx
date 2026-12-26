import { useEffect, useState } from 'react';
import { MapPin, Copy, Check, Sun, Moon, Smartphone } from 'lucide-react';
import type { Language, TranslationDict } from '../i18n/translations';
import {
  type AsrSchool,
  type JamaatOverrides,
  type LocationConfig,
  CALCULATION_METHODS,
  LOCATION_PRESETS,
  SALAH_WITH_JAMAAT,
  isValidHHMM,
} from '../utils/prayerTimes';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsGuideViewProps {
  t: TranslationDict;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
  school: AsrSchool;
  onChangeSchool: (school: AsrSchool) => void;
  method: number;
  onChangeMethod: (method: number) => void;
  use24Hour: boolean;
  onChangeUse24Hour: (use24Hour: boolean) => void;
  location: LocationConfig;
  onSelectLocation: (loc: LocationConfig) => void;
  onRequestGps: () => void;
  gpsLoading: boolean;
  gpsStatusMessage: string | null;
  jamaatOverrides: JamaatOverrides;
  onSaveJamaat: (overrides: JamaatOverrides) => void;
}

export function SettingsGuideView({
  t,
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
  school,
  onChangeSchool,
  method,
  onChangeMethod,
  use24Hour,
  onChangeUse24Hour,
  location,
  onSelectLocation,
  onRequestGps,
  gpsLoading,
  gpsStatusMessage,
  jamaatOverrides,
  onSaveJamaat,
}: SettingsGuideViewProps) {
  const [customName, setCustomName] = useState(location.name);
  const [customLat, setCustomLat] = useState(String(location.latitude));
  const [customLng, setCustomLng] = useState(String(location.longitude));
  const [coordsError, setCoordsError] = useState<string | null>(null);
  const [coordsSaved, setCoordsSaved] = useState(false);

  const [draftJamaat, setDraftJamaat] = useState<JamaatOverrides>(jamaatOverrides);
  const [jamaatSaved, setJamaatSaved] = useState(false);
  const [jamaatError, setJamaatError] = useState<string | null>(null);

  const [copiedSteps, setCopiedSteps] = useState(false);

  useEffect(() => {
    setCustomName(location.name);
    setCustomLat(String(location.latitude));
    setCustomLng(String(location.longitude));
  }, [location.name, location.latitude, location.longitude]);

  useEffect(() => {
    setDraftJamaat(jamaatOverrides);
  }, [jamaatOverrides]);

  function handleApplyCoords(e: React.FormEvent) {
    e.preventDefault();
    const lat = Number(customLat);
    const lng = Number(customLng);
    if (
      Number.isNaN(lat) ||
      Number.isNaN(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      setCoordsError(t.settings.invalidCoords);
      setCoordsSaved(false);
      return;
    }
    setCoordsError(null);
    onSelectLocation({
      name: customName.trim() || `${lat.toFixed(3)}, ${lng.toFixed(3)}`,
      latitude: Number(lat.toFixed(4)),
      longitude: Number(lng.toFixed(4)),
      source: 'custom',
    });
    setCoordsSaved(true);
    setTimeout(() => setCoordsSaved(false), 2000);
  }

  function handleSaveJamaatLocal(e: React.FormEvent) {
    e.preventDefault();
    const cleaned: JamaatOverrides = {};
    for (const key of SALAH_WITH_JAMAAT) {
      const val = (draftJamaat[key as keyof JamaatOverrides] ?? '').trim();
      if (val && !isValidHHMM(val)) {
        setJamaatError(`${t.prayers[key]}: HH:MM (24h)`);
        return;
      }
      if (val) {
        cleaned[key as keyof JamaatOverrides] = val;
      }
    }
    setJamaatError(null);
    onSaveJamaat(cleaned);
    setJamaatSaved(true);
    setTimeout(() => setJamaatSaved(false), 2000);
  }

  async function handleCopyBuildSteps() {
    const text = [
      t.settings.androidTitle,
      '',
      t.settings.androidIntro,
      '',
      ...t.settings.androidSteps.map((step, i) => `${i + 1}. ${step}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSteps(true);
      setTimeout(() => setCopiedSteps(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked in iframe
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
          {t.settings.title}
        </h1>
        <p className="text-sm sm:text-base text-[#55615E] dark:text-[#A0ADA9] max-w-2xl">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Preferences Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Language + Appearance */}
        <section className="bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 space-y-6">
          <div className="space-y-3">
            <div>
              <h2 className="text-base font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                {t.settings.languageTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#55615E] dark:text-[#A0ADA9] mt-0.5">
                {t.settings.languageDesc}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'ur', label: 'اردو' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLanguage(opt.code)}
                  className={`min-h-[44px] px-3 py-2 text-sm font-semibold rounded-xl border transition-colors ${
                    language === opt.code
                      ? 'bg-[#0F5143] dark:bg-[#2F7D6C] border-[#0F5143] dark:border-[#2F7D6C] text-white'
                      : 'border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-50 dark:hover:bg-stone-800/60'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-stone-800 space-y-3">
            <h2 className="text-base font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
              {t.settings.appearanceTitle}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-sm font-semibold rounded-xl border transition-colors ${
                  theme === 'light'
                    ? 'bg-[#0F5143] border-[#0F5143] text-white'
                    : 'border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-50 dark:hover:bg-stone-800/60'
                }`}
              >
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>{t.settings.lightMode}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-sm font-semibold rounded-xl border transition-colors ${
                  theme === 'dark'
                    ? 'bg-[#2F7D6C] border-[#2F7D6C] text-white'
                    : 'border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-50 dark:hover:bg-stone-800/60'
                }`}
              >
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>{t.settings.darkMode}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Prayer Calculation Preferences */}
        <section className="bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 space-y-5">
          <h2 className="text-base font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
            {t.settings.calculationTitle}
          </h2>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[#64706D] dark:text-[#8F9D99]">
              {t.settings.asrSchoolLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChangeSchool(1)}
                className={`text-start p-3.5 rounded-xl border transition-colors ${
                  school === 1
                    ? 'border-[#0F5143] dark:border-[#4EA894] bg-[#0F5143]/[0.06] dark:bg-[#4EA894]/[0.12]'
                    : 'border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800/50'
                }`}
              >
                <span className="block text-sm font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                  {t.settings.hanafiLabel}
                </span>
                <span className="block text-xs text-[#55615E] dark:text-[#A0ADA9] mt-1">
                  {t.settings.hanafiDesc}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onChangeSchool(0)}
                className={`text-start p-3.5 rounded-xl border transition-colors ${
                  school === 0
                    ? 'border-[#0F5143] dark:border-[#4EA894] bg-[#0F5143]/[0.06] dark:bg-[#4EA894]/[0.12]'
                    : 'border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800/50'
                }`}
              >
                <span className="block text-sm font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                  {t.settings.shafiiLabel}
                </span>
                <span className="block text-xs text-[#55615E] dark:text-[#A0ADA9] mt-1">
                  {t.settings.shafiiDesc}
                </span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="calc-method" className="block text-xs font-medium text-[#64706D] dark:text-[#8F9D99]">
              {t.settings.methodLabel}
            </label>
            <select
              id="calc-method"
              value={method}
              onChange={(e) => onChangeMethod(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#0E1615] text-sm text-[#1C2422] dark:text-[#EEF2F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5143]"
            >
              {CALCULATION_METHODS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label[language]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#64706D] dark:text-[#8F9D99]">
              {t.settings.clockFormatLabel}
            </p>
            <div className="inline-flex p-1 rounded-lg bg-stone-100 dark:bg-stone-800/80">
              <button
                type="button"
                onClick={() => onChangeUse24Hour(false)}
                className={`min-h-[36px] px-4 text-xs font-semibold rounded-md transition-colors ${
                  !use24Hour
                    ? 'bg-white dark:bg-[#192624] text-[#0F5143] dark:text-[#4EA894] shadow-sm'
                    : 'text-[#55615E] dark:text-[#A0ADA9]'
                }`}
              >
                {t.settings.format12}
              </button>
              <button
                type="button"
                onClick={() => onChangeUse24Hour(true)}
                className={`min-h-[36px] px-4 text-xs font-semibold rounded-md transition-colors ${
                  use24Hour
                    ? 'bg-white dark:bg-[#192624] text-[#0F5143] dark:text-[#4EA894] shadow-sm'
                    : 'text-[#55615E] dark:text-[#A0ADA9]'
                }`}
              >
                {t.settings.format24}
              </button>
            </div>
          </div>
        </section>

        {/* Location & GPS Manager */}
        <section className="bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                {t.settings.locationTitle}
              </h2>
              <p className="text-xs text-[#64706D] dark:text-[#8F9D99] mt-1 tabular-nums">
                {location.name} · {location.latitude.toFixed(4)}°, {location.longitude.toFixed(4)}°
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestGps}
              disabled={gpsLoading}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 text-xs font-semibold rounded-lg bg-[#0F5143] hover:bg-[#0B4034] dark:bg-[#2F7D6C] text-white disabled:opacity-60"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{gpsLoading ? t.settings.gpsRequesting : t.settings.useGpsBtn}</span>
            </button>
          </div>

          {gpsStatusMessage && (
            <p className="text-xs font-medium text-[#0F5143] dark:text-[#4EA894]" role="status">
              {gpsStatusMessage}
            </p>
          )}

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#64706D] dark:text-[#8F9D99]">
              {t.settings.presetsLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {LOCATION_PRESETS.map((preset) => {
                const isSelected =
                  Math.abs(preset.latitude - location.latitude) < 0.001 &&
                  Math.abs(preset.longitude - location.longitude) < 0.001;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      onSelectLocation(preset);
                      setCustomName(preset.name);
                      setCustomLat(String(preset.latitude));
                      setCustomLng(String(preset.longitude));
                    }}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[#0F5143]/[0.08] dark:bg-[#4EA894]/[0.14] border-[#0F5143] dark:border-[#4EA894] text-[#0F5143] dark:text-[#4EA894]'
                        : 'border-stone-200 dark:border-stone-700 text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]'
                    }`}
                  >
                    {preset.name}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleApplyCoords} className="space-y-3 pt-4 border-t border-stone-100 dark:border-stone-800">
            <p className="text-xs font-medium text-[#64706D] dark:text-[#8F9D99]">
              {t.settings.customCoordsLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-3">
                <label htmlFor="loc-name" className="block text-xs text-[#55615E] dark:text-[#A0ADA9] mb-1">
                  {t.settings.locationNameLabel}
                </label>
                <input
                  id="loc-name"
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#0E1615] text-sm text-[#1C2422] dark:text-[#EEF2F0]"
                />
              </div>
              <div>
                <label htmlFor="loc-lat" className="block text-xs text-[#55615E] dark:text-[#A0ADA9] mb-1">
                  {t.settings.latitudeLabel}
                </label>
                <input
                  id="loc-lat"
                  type="text"
                  inputMode="decimal"
                  value={customLat}
                  onChange={(e) => setCustomLat(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#0E1615] text-sm tabular-nums text-[#1C2422] dark:text-[#EEF2F0]"
                />
              </div>
              <div>
                <label htmlFor="loc-lng" className="block text-xs text-[#55615E] dark:text-[#A0ADA9] mb-1">
                  {t.settings.longitudeLabel}
                </label>
                <input
                  id="loc-lng"
                  type="text"
                  inputMode="decimal"
                  value={customLng}
                  onChange={(e) => setCustomLng(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#0E1615] text-sm tabular-nums text-[#1C2422] dark:text-[#EEF2F0]"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full min-h-[42px] px-3 text-xs font-semibold rounded-lg border border-stone-300 dark:border-stone-600 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                >
                  {coordsSaved ? t.settings.copied : t.settings.applyCoords}
                </button>
              </div>
            </div>
            {coordsError && (
              <p className="text-xs font-medium text-red-700 dark:text-red-400">{coordsError}</p>
            )}
          </form>
        </section>

        {/* Local Jamaat Timetable Editor */}
        <section className="bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
              {t.settings.jamaatSectionTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#55615E] dark:text-[#A0ADA9] mt-0.5">
              {t.settings.jamaatSectionDesc}
            </p>
          </div>

          <form onSubmit={handleSaveJamaatLocal} className="space-y-3">
            {SALAH_WITH_JAMAAT.map((key) => (
              <div key={key} className="flex items-center justify-between gap-4">
                <label htmlFor={`settings-jamaat-${key}`} className="text-sm font-medium text-[#1C2422] dark:text-[#EEF2F0]">
                  {t.prayers[key]}
                </label>
                <input
                  id={`settings-jamaat-${key}`}
                  type="time"
                  value={draftJamaat[key as keyof JamaatOverrides] ?? ''}
                  onChange={(e) =>
                    setDraftJamaat((prev) => ({
                      ...prev,
                      [key]: e.target.value,
                    }))
                  }
                  className="min-h-[42px] w-36 px-3 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-[#0E1615] text-sm tabular-nums text-[#1C2422] dark:text-[#EEF2F0]"
                />
              </div>
            ))}

            {jamaatError && (
              <p className="text-xs font-medium text-red-700 dark:text-red-400">{jamaatError}</p>
            )}

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-stone-100 dark:border-stone-800">
              <button
                type="button"
                onClick={() => {
                  setDraftJamaat({});
                  onSaveJamaat({});
                }}
                className="min-h-[40px] px-2 text-xs font-medium text-[#55615E] dark:text-[#A0ADA9] hover:text-[#1C2422] dark:hover:text-[#EEF2F0]"
              >
                {t.schedule.clearOverrides}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 text-xs font-semibold rounded-lg bg-[#0F5143] hover:bg-[#0B4034] dark:bg-[#2F7D6C] text-white"
              >
                {jamaatSaved && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{jamaatSaved ? t.settings.copied : t.schedule.saveJamaat}</span>
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Honest Project Status & Android Build Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
            {t.settings.roadmapTitle}
          </h2>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-[#0F5143] dark:text-[#4EA894]">
              {t.settings.includedHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#3F4A47] dark:text-[#BAC6C2] list-disc list-inside">
              {t.settings.includedItems.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-2.5">
            <h3 className="text-xs font-semibold text-[#9A7638] dark:text-[#C9A461]">
              {t.settings.plannedHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#55615E] dark:text-[#A0ADA9] list-disc list-inside">
              {t.settings.plannedItems.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center shrink-0 mt-0.5">
                <Smartphone className="w-4 h-4 text-[#0F5143] dark:text-[#4EA894]" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
                  {t.settings.androidTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#55615E] dark:text-[#A0ADA9] mt-1">
                  {t.settings.androidIntro}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyBuildSteps}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800 whitespace-nowrap shrink-0"
            >
              {copiedSteps ? <Check className="w-3.5 h-3.5 text-[#0F5143]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSteps ? t.settings.copied : t.settings.copySteps}</span>
            </button>
          </div>

          <div className="pt-2 space-y-3">
            <PWAInstallButton language={language} showFallbackNote />

            <div className="rounded-xl bg-stone-50 dark:bg-[#0E1615] border border-stone-200/70 dark:border-stone-800 p-4 space-y-2">
              <h3 className="text-xs font-semibold text-[#0F5143] dark:text-[#4EA894]">
                {language === 'hi'
                  ? 'बिना Android Studio के APK बनाएँ (PWABuilder)'
                  : language === 'ur'
                    ? 'بغیر Android Studio کے APK بنائیں (PWABuilder)'
                    : 'Fastest APK option without Android Studio (PWABuilder)'}
              </h3>
              <ol className="space-y-1.5 text-xs text-[#55615E] dark:text-[#A0ADA9] list-decimal list-inside leading-relaxed">
                {language === 'hi' ? (
                  <>
                    <li>इस ऐप को Publish करें और लाइव HTTPS लिंक कॉपी करें।</li>
                    <li>pwabuilder.com खोलें और अपना लाइव लिंक पेस्ट करके Start दबाएँ।</li>
                    <li>Package For Stores → Android → Generate Package चुनकर APK डाउनलोड करें।</li>
                  </>
                ) : language === 'ur' ? (
                  <>
                    <li>اس ایپ کو Publish کریں اور لائیو HTTPS لنک کاپی کریں۔</li>
                    <li>pwabuilder.com کھولیں، اپنا لائیو لنک پیسٹ کرکے Start دبائیں۔</li>
                    <li>Package For Stores → Android → Generate Package سے APK ڈاؤن لوڈ کریں۔</li>
                  </>
                ) : (
                  <>
                    <li>Publish this app and copy its live HTTPS URL.</li>
                    <li>Open pwabuilder.com, paste the published URL, and click Start.</li>
                    <li>Choose Package For Stores → Android → Generate Package to download an APK/AAB.</li>
                  </>
                )}
              </ol>
            </div>
          </div>

          <ol className="space-y-2.5 pt-2 text-sm text-[#3F4A47] dark:text-[#BAC6C2] list-decimal list-inside">
            {t.settings.androidSteps.map((step, index) => (
              <li key={index} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>

          <p className="text-xs text-[#64706D] dark:text-[#8F9D99] pt-4 border-t border-stone-100 dark:border-stone-800">
            {t.settings.cautionFooter}
          </p>
        </section>
      </div>
    </div>
  );
}
