import { useCallback, useEffect, useState } from 'react';
import { TRANSLATIONS, type Language } from './i18n/translations';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  type AsrSchool,
  type JamaatOverrides,
  type LocationConfig,
  type PrayerTimingsResponse,
  LOCATION_PRESETS,
  fetchPrayerTimings,
} from './utils/prayerTimes';
import { TopNav, type AppView } from './components/TopNav';
import { BottomNav } from './components/BottomNav';
import { PrayerScheduleView } from './components/PrayerScheduleView';
import { QiblaView } from './components/QiblaView';
import { TasbeehView } from './components/TasbeehView';
import { SettingsGuideView } from './components/SettingsGuideView';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { PWAInstallButton } from './components/PWAInstallButton';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('prayers');
  const [language, setLanguage] = useLocalStorage<Language>('nmk_lang_v1', 'en');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('nmk_theme_v1', 'light');
  const [school, setSchool] = useLocalStorage<AsrSchool>('nmk_asr_school_v1', 1); // Hanafi default
  const [method, setMethod] = useLocalStorage<number>('nmk_calc_method_v1', 1); // Karachi default
  const [use24Hour, setUse24Hour] = useLocalStorage<boolean>('nmk_clock_24h_v1', false);
  const [location, setLocation] = useLocalStorage<LocationConfig>('nmk_location_v1', LOCATION_PRESETS[0]);
  const [jamaatOverrides, setJamaatOverrides] = useLocalStorage<JamaatOverrides>('nmk_jamaat_v1', {});

  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [now, setNow] = useState<Date>(() => new Date());

  const [prayerData, setPrayerData] = useState<PrayerTimingsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchVersion, setFetchVersion] = useState<number>(0);

  const [gpsLoading, setGpsLoading] = useState<boolean>(false);
  const [gpsStatusMessage, setGpsStatusMessage] = useState<string | null>(null);
  const isOnline = useOnlineStatus();

  const t = TRANSLATIONS[language];

  // Sync HTML lang, dir (RTL for Urdu), and dark mode class
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ur' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // 1-second live clock for countdown
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Fetch prayer timings from Aladhan API whenever parameters change
  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setLoading(true);
    setError(null);

    fetchPrayerTimings({
      date: selectedDate,
      latitude: location.latitude,
      longitude: location.longitude,
      method,
      school,
      signal: controller.signal,
    })
      .then((res) => {
        if (!active) return;
        setPrayerData(res);
        setLoading(false);
      })
      .catch((err) => {
        if (!active || err?.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Network error');
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [selectedDate, location.latitude, location.longitude, method, school, fetchVersion]);

  const handleRequestGps = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatusMessage(t.settings.gpsUnsupported);
      return;
    }

    setGpsLoading(true);
    setGpsStatusMessage(t.settings.gpsRequesting);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = Number(position.coords.latitude.toFixed(4));
        const lng = Number(position.coords.longitude.toFixed(4));
        setLocation({
          name: `GPS (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
          latitude: lat,
          longitude: lng,
          source: 'gps',
        });
        setGpsLoading(false);
        setGpsStatusMessage(t.settings.gpsGranted);
      },
      () => {
        setGpsLoading(false);
        setGpsStatusMessage(t.settings.gpsDenied);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, [setLocation, t.settings.gpsDenied, t.settings.gpsGranted, t.settings.gpsRequesting, t.settings.gpsUnsupported]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F1] text-[#1C2422] dark:bg-[#0E1615] dark:text-[#EEF2F0] transition-colors duration-200">
      <TopNav
        activeView={activeView}
        onSelectView={setActiveView}
        onRequestLocation={handleRequestGps}
        gpsLoading={gpsLoading}
        t={t}
      />

      {!isOnline && (
        <div
          role="status"
          className="bg-[#9A7638] text-white text-xs font-medium text-center py-2 px-4"
        >
          {language === 'hi'
            ? 'ऑफ़लाइन मोड — कैश किया गया डेटा दिख रहा है।'
            : language === 'ur'
              ? 'آف لائن موڈ — محفوظ شدہ ڈیٹا دکھایا جا رہا ہے۔'
              : 'Offline mode — showing saved timetable and cached data.'}
        </div>
      )}

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 md:pb-12">
        {activeView === 'prayers' && (
          <PrayerScheduleView
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            location={location}
            school={school}
            onChangeSchool={setSchool}
            method={method}
            use24Hour={use24Hour}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            now={now}
            data={prayerData}
            loading={loading}
            error={error}
            onRetry={() => setFetchVersion((v) => v + 1)}
            jamaatOverrides={jamaatOverrides}
            onSaveJamaat={setJamaatOverrides}
            gpsStatusMessage={gpsStatusMessage}
          />
        )}

        {activeView === 'qibla' && <QiblaView location={location} t={t} />}

        {activeView === 'tasbeeh' && <TasbeehView language={language} t={t} />}

        {activeView === 'settings' && (
          <SettingsGuideView
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            theme={theme}
            onChangeTheme={setTheme}
            school={school}
            onChangeSchool={setSchool}
            method={method}
            onChangeMethod={setMethod}
            use24Hour={use24Hour}
            onChangeUse24Hour={setUse24Hour}
            location={location}
            onSelectLocation={setLocation}
            onRequestGps={handleRequestGps}
            gpsLoading={gpsLoading}
            gpsStatusMessage={gpsStatusMessage}
            jamaatOverrides={jamaatOverrides}
            onSaveJamaat={setJamaatOverrides}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-stone-200/80 dark:border-stone-800/80 py-6">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#64706D] dark:text-[#8F9D99]">
          <span>{t.appName}</span>
          <div className="flex items-center gap-4">
            <span>{t.settings.cautionFooter}</span>
            <PWAInstallButton language={language} />
          </div>
        </div>
      </footer>

      <BottomNav activeView={activeView} onSelectView={setActiveView} t={t} />
    </div>
  );
}
