import { useEffect, useMemo, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';
import {
  type LocationConfig,
  computeDistanceToKaabaKm,
  computeQiblaBearing,
} from '../utils/prayerTimes';

const INTERIOR_IMAGE = '/src/assets/images/masjid_interior_calm_1798303053473.jpg';

interface QiblaViewProps {
  location: LocationConfig;
  t: TranslationDict;
}

interface OrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface OrientationConstructorWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function QiblaView({ location, t }: QiblaViewProps) {
  const [heading, setHeading] = useState(0);
  const [sensorActive, setSensorActive] = useState(false);
  const [sensorNote, setSensorNote] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const qiblaBearing = useMemo(
    () => computeQiblaBearing(location.latitude, location.longitude),
    [location.latitude, location.longitude]
  );

  const distanceKm = useMemo(
    () => computeDistanceToKaabaKm(location.latitude, location.longitude),
    [location.latitude, location.longitude]
  );

  const relativeAngle = ((qiblaBearing - heading) % 360 + 360) % 360;
  const signedDelta = relativeAngle > 180 ? relativeAngle - 360 : relativeAngle;
  const isAligned = Math.abs(signedDelta) <= 4;

  useEffect(() => {
    if (!sensorActive) return;

    function handleOrientation(event: DeviceOrientationEvent) {
      const e = event as OrientationEventWithWebkit;
      if (typeof e.webkitCompassHeading === 'number') {
        setHeading(Math.round(e.webkitCompassHeading));
      } else if (typeof e.alpha === 'number') {
        setHeading(Math.round((360 - e.alpha) % 360));
      }
    }

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [sensorActive]);

  async function handleEnableCompass() {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setSensorNote(t.qibla.compassUnsupported);
      return;
    }

    const OrientationCtor = window.DeviceOrientationEvent as unknown as OrientationConstructorWithPermission;
    try {
      if (typeof OrientationCtor.requestPermission === 'function') {
        const permission = await OrientationCtor.requestPermission();
        if (permission !== 'granted') {
          setSensorNote(t.qibla.compassUnsupported);
          return;
        }
      }
      setSensorActive(true);
      setSensorNote(null);
    } catch {
      setSensorNote(t.qibla.compassUnsupported);
    }
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-1.5">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C2422] dark:text-[#EEF2F0]">
          {t.qibla.title}
        </h1>
        <p className="text-sm sm:text-base text-[#55615E] dark:text-[#A0ADA9] max-w-2xl">
          {t.qibla.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Compass Card */}
        <section className="lg:col-span-7 bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-6 sm:p-8 flex flex-col items-center justify-between gap-6">
          <div className="w-full flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 dark:border-stone-800 pb-4">
            <div>
              <p className="text-xs text-[#64706D] dark:text-[#8F9D99]">{t.qibla.bearingLabel}</p>
              <p className="text-2xl font-semibold tabular-nums text-[#0F5143] dark:text-[#4EA894]">
                {qiblaBearing.toFixed(1)}°
              </p>
            </div>
            <div className="text-end">
              <p className="text-xs text-[#64706D] dark:text-[#8F9D99]">{t.qibla.distanceLabel}</p>
              <p className="text-2xl font-semibold tabular-nums text-[#1C2422] dark:text-[#EEF2F0]">
                {distanceKm.toLocaleString()} {t.qibla.kmUnit}
              </p>
            </div>
          </div>

          {/* SVG Compass Dial */}
          <div className="relative w-full max-w-[300px] aspect-square flex items-center justify-center my-2">
            {/* Top fixed reference notch */}
            <div
              aria-hidden="true"
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[11px] border-t-[#9A7638] dark:border-t-[#C9A461] z-10"
            />

            <svg
              viewBox="0 0 280 280"
              className="w-full h-full transition-transform duration-150 ease-out"
              style={{ transform: `rotate(${-heading}deg)` }}
              role="img"
              aria-label={`Qibla compass pointing at ${qiblaBearing.toFixed(1)} degrees`}
            >
              {/* Outer ring */}
              <circle
                cx="140"
                cy="140"
                r="130"
                className="fill-stone-50/70 dark:fill-[#0E1615] stroke-stone-300 dark:stroke-stone-700"
                strokeWidth="1.5"
              />
              <circle
                cx="140"
                cy="140"
                r="102"
                className="fill-none stroke-stone-200 dark:stroke-stone-800"
                strokeWidth="1"
              />

              {/* Degree ticks */}
              {Array.from({ length: 36 }).map((_, i) => {
                const angle = i * 10;
                const isMajor = angle % 90 === 0;
                const isMid = angle % 30 === 0;
                const innerR = isMajor ? 112 : isMid ? 118 : 122;
                return (
                  <line
                    key={angle}
                    x1="140"
                    y1={140 - innerR}
                    x2="140"
                    y2="14"
                    transform={`rotate(${angle} 140 140)`}
                    className={
                      angle === 0
                        ? 'stroke-[#9A7638] dark:stroke-[#C9A461]'
                        : isMajor
                          ? 'stroke-stone-600 dark:stroke-stone-400'
                          : 'stroke-stone-300 dark:stroke-stone-700'
                    }
                    strokeWidth={isMajor ? 2 : 1}
                  />
                );
              })}

              {/* Cardinal letters */}
              <text x="140" y="45" textAnchor="middle" className="fill-[#9A7638] dark:fill-[#C9A461] text-[13px] font-semibold">N</text>
              <text x="236" y="145" textAnchor="middle" className="fill-[#55615E] dark:fill-[#A0ADA9] text-[12px] font-medium">E</text>
              <text x="140" y="243" textAnchor="middle" className="fill-[#55615E] dark:fill-[#A0ADA9] text-[12px] font-medium">S</text>
              <text x="44" y="145" textAnchor="middle" className="fill-[#55615E] dark:fill-[#A0ADA9] text-[12px] font-medium">W</text>

              {/* Qibla Bearing Needle */}
              <g transform={`rotate(${qiblaBearing} 140 140)`}>
                <line
                  x1="140"
                  y1="140"
                  x2="140"
                  y2="36"
                  className="stroke-[#0F5143] dark:stroke-[#4EA894]"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <polygon
                  points="140,22 130,44 150,44"
                  className="fill-[#0F5143] dark:fill-[#4EA894]"
                />
                {/* Kaaba small marker on rim */}
                <rect
                  x="133"
                  y="54"
                  width="14"
                  height="14"
                  rx="2"
                  className="fill-[#1C2422] dark:fill-[#EEF2F0] stroke-[#9A7638] dark:stroke-[#C9A461]"
                  strokeWidth="1.5"
                />
              </g>

              {/* Center hub */}
              <circle cx="140" cy="140" r="7" className="fill-[#0F5143] dark:fill-[#4EA894]" />
              <circle cx="140" cy="140" r="3" className="fill-white dark:fill-[#0E1615]" />
            </svg>
          </div>

          {/* Alignment readout */}
          <div className="text-center space-y-1">
            <p
              className={`text-sm font-semibold ${
                isAligned
                  ? 'text-[#0F5143] dark:text-[#4EA894]'
                  : 'text-[#1C2422] dark:text-[#EEF2F0]'
              }`}
            >
              {isAligned
                ? t.qibla.aligned
                : signedDelta > 0
                  ? `${t.qibla.turnRight} · ${Math.abs(Math.round(signedDelta))}°`
                  : `${t.qibla.turnLeft} · ${Math.abs(Math.round(signedDelta))}°`}
            </p>
            <p className="text-xs text-[#64706D] dark:text-[#8F9D99]">{t.qibla.alignHint}</p>
          </div>

          {/* Controls */}
          <div className="w-full space-y-4 pt-4 border-t border-stone-100 dark:border-stone-800">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#55615E] dark:text-[#A0ADA9]">
                <label htmlFor="heading-slider">{t.qibla.manualHeading}</label>
                <span className="tabular-nums font-semibold text-[#1C2422] dark:text-[#EEF2F0]">{heading}°</span>
              </div>
              <input
                id="heading-slider"
                type="range"
                min={0}
                max={359}
                value={heading}
                onChange={(e) => {
                  setSensorActive(false);
                  setHeading(Number(e.target.value));
                }}
                className="w-full accent-[#0F5143] cursor-pointer"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleEnableCompass}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F5143] hover:bg-[#0B4034] dark:bg-[#2F7D6C] dark:hover:bg-[#3A907D] text-white transition-colors"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{sensorActive ? t.qibla.compassActive : t.qibla.enableCompass}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSensorActive(false);
                  setHeading(0);
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-xs font-semibold rounded-lg border border-stone-200 dark:border-stone-700 text-[#1C2422] dark:text-[#EEF2F0] hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.qibla.resetNorth}</span>
              </button>
            </div>

            {sensorNote && (
              <p className="text-xs text-[#9A7638] dark:text-[#C9A461]">{sensorNote}</p>
            )}
          </div>
        </section>

        {/* Architectural Visual + Metadata */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-2xl min-h-[280px] flex-1 bg-[#142522]">
            {!imgError ? (
              <img
                src={INTERIOR_IMAGE}
                alt="Serene mosque prayer hall interior facing the mihrab"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F5143] to-[#112420]" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081613]/85 via-transparent to-transparent"
            />
            <div className="relative z-10 h-full p-6 flex items-end">
              <p className="text-sm text-white/95 font-medium">{t.qibla.visualCaption}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#15201E] rounded-2xl border border-stone-200/80 dark:border-stone-800/90 p-5 space-y-2 text-sm">
            <p className="font-semibold text-[#1C2422] dark:text-[#EEF2F0]">{location.name}</p>
            <p className="text-xs text-[#55615E] dark:text-[#A0ADA9] tabular-nums">
              {location.latitude.toFixed(4)}° N, {location.longitude.toFixed(4)}° E
            </p>
            <p className="text-xs text-[#64706D] dark:text-[#8F9D99] pt-2 border-t border-stone-100 dark:border-stone-800">
              {t.qibla.kaabaCoords}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
