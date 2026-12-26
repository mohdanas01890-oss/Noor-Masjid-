import type { PrayerKey, Language } from '../i18n/translations';

export type AsrSchool = 1 | 0; // 1 = Hanafi (default), 0 = Shafi'i / Standard

export interface LocationConfig {
  name: string;
  latitude: number;
  longitude: number;
  source: 'preset' | 'gps' | 'custom';
}

export interface CalculationMethodOption {
  id: number;
  label: Record<Language, string>;
}

export const CALCULATION_METHODS: CalculationMethodOption[] = [
  {
    id: 1,
    label: {
      en: 'Karachi (South Asia / India)',
      hi: 'कराची (दक्षिण एशिया / भारत)',
      ur: 'کراچی (جنوبی ایشیا / بھارت)',
    },
  },
  {
    id: 3,
    label: {
      en: 'Muslim World League',
      hi: 'मुस्लिम वर्ल्ड लीग',
      ur: 'مسلم ورلڈ لیگ',
    },
  },
  {
    id: 2,
    label: {
      en: 'ISNA (North America)',
      hi: 'ISNA (उत्तरी अमेरिका)',
      ur: 'ISNA (شمالی امریکہ)',
    },
  },
  {
    id: 4,
    label: {
      en: 'Umm al-Qura (Makkah)',
      hi: 'उम्म अल-क़ुरा (मक्का)',
      ur: 'ام القریٰ (مکہ)',
    },
  },
  {
    id: 5,
    label: {
      en: 'Egyptian General Authority',
      hi: 'मिस्र सामान्य प्राधिकरण',
      ur: 'مصری جنرل اتھارٹی',
    },
  },
];

export const LOCATION_PRESETS: LocationConfig[] = [
  {
    name: 'Kureni, Delhi NCR',
    latitude: 28.8673,
    longitude: 77.0811,
    source: 'preset',
  },
  {
    name: 'New Delhi, India',
    latitude: 28.6139,
    longitude: 77.209,
    source: 'preset',
  },
  {
    name: 'Aligarh, India',
    latitude: 27.8974,
    longitude: 78.088,
    source: 'preset',
  },
  {
    name: 'Lucknow, India',
    latitude: 26.8467,
    longitude: 80.9462,
    source: 'preset',
  },
  {
    name: 'Mumbai, India',
    latitude: 19.076,
    longitude: 72.8777,
    source: 'preset',
  },
];

export const PRAYER_ORDER: PrayerKey[] = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export const SALAH_WITH_JAMAAT: PrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export interface JamaatOverrides {
  Fajr?: string;
  Dhuhr?: string;
  Asr?: string;
  Maghrib?: string;
  Isha?: string;
}

export interface PrayerTimingsResponse {
  timings: Record<PrayerKey, string>;
  hijriDate: string;
  gregorianDate: string;
  timezone: string;
  methodName: string;
}

function cleanTimeString(raw: string): string {
  const match = raw.match(/(\d{1,2}:\d{2})/);
  if (!match) return raw;
  const [h, m] = match[1].split(':');
  return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`;
}

export function formatApiDateParam(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

export async function fetchPrayerTimings(params: {
  date: Date;
  latitude: number;
  longitude: number;
  method: number;
  school: AsrSchool;
  signal?: AbortSignal;
}): Promise<PrayerTimingsResponse> {
  const dateParam = formatApiDateParam(params.date);
  const url = new URL(`https://api.aladhan.com/v1/timings/${dateParam}`);
  url.searchParams.set('latitude', String(params.latitude));
  url.searchParams.set('longitude', String(params.longitude));
  url.searchParams.set('method', String(params.method));
  url.searchParams.set('school', String(params.school));

  const res = await fetch(url.toString(), { signal: params.signal });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const json = await res.json();
  if (!json || json.code !== 200 || !json.data?.timings) {
    throw new Error('Invalid response from prayer time service');
  }

  const t = json.data.timings;
  const hijri = json.data.date?.hijri;
  const gregorian = json.data.date?.gregorian;

  return {
    timings: {
      Fajr: cleanTimeString(t.Fajr),
      Sunrise: cleanTimeString(t.Sunrise),
      Dhuhr: cleanTimeString(t.Dhuhr),
      Asr: cleanTimeString(t.Asr),
      Maghrib: cleanTimeString(t.Maghrib),
      Isha: cleanTimeString(t.Isha),
    },
    hijriDate: hijri ? `${hijri.day} ${hijri.month?.en ?? ''} ${hijri.year} AH` : '',
    gregorianDate: gregorian ? `${gregorian.day} ${gregorian.month?.en ?? ''} ${gregorian.year}` : '',
    timezone: json.data.meta?.timezone ?? '',
    methodName: json.data.meta?.method?.name ?? '',
  };
}

export function formatTimeDisplay(hhmm: string, use24Hour: boolean): string {
  if (!hhmm || !/^\d{1,2}:\d{2}$/.test(hhmm)) return '—';
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  if (use24Hour) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function isValidHHMM(value: string): boolean {
  if (!value.trim()) return true;
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value.trim());
}

export function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export interface NextPrayerInfo {
  currentKey: PrayerKey | null;
  nextKey: PrayerKey;
  secondsRemaining: number;
  isTomorrow: boolean;
}

export function computeNextPrayer(timings: Record<PrayerKey, string>, now: Date): NextPrayerInfo {
  const currentSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const ordered = PRAYER_ORDER.map((key) => ({
    key,
    seconds: timeToMinutes(timings[key]) * 60,
  }));

  let currentKey: PrayerKey | null = 'Isha';
  for (let i = 0; i < ordered.length; i++) {
    if (ordered[i].seconds > currentSeconds) {
      currentKey = i === 0 ? 'Isha' : ordered[i - 1].key;
      return {
        currentKey,
        nextKey: ordered[i].key,
        secondsRemaining: Math.max(0, ordered[i].seconds - currentSeconds),
        isTomorrow: false,
      };
    }
  }

  // After Isha — next prayer is tomorrow's Fajr
  const fajrSeconds = ordered[0].seconds;
  return {
    currentKey: 'Isha',
    nextKey: 'Fajr',
    secondsRemaining: Math.max(0, 86400 - currentSeconds + fajrSeconds),
    isTomorrow: true,
  };
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function isSameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// Kaaba coordinates in Makkah
const KAABA_LAT = 21.422487;
const KAABA_LNG = 39.826206;

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

export function computeQiblaBearing(latitude: number, longitude: number): number {
  const phi1 = toRad(latitude);
  const phi2 = toRad(KAABA_LAT);
  const deltaLambda = toRad(KAABA_LNG - longitude);

  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);
  const bearing = toDeg(Math.atan2(y, x));
  return (bearing + 360) % 360;
}

export function computeDistanceToKaabaKm(latitude: number, longitude: number): number {
  const R = 6371;
  const dLat = toRad(KAABA_LAT - latitude);
  const dLon = toRad(KAABA_LNG - longitude);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(latitude)) * Math.cos(toRad(KAABA_LAT)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}
