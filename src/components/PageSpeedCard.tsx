import { FormEvent, useEffect, useRef, useState } from 'react';
import { GaugeMetric, PAGE_SPEED_METRICS } from '../data/portfolioData';

interface PageSpeedCardProps {
  onRequestAudit: (url: string, metricLabel?: string) => void;
}

const CIRCLE_RADIUS = 29;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

interface CircleRatingStyle {
  stroke: string;
  trackStroke: string;
  fill: string;
  textClass: string;
  pillBgClass: string;
  dotClass: string;
}

function getRatingStyle(score: number): CircleRatingStyle {
  if (score >= 90) {
    return {
      stroke: '#00CC66',
      trackStroke: 'rgba(0, 204, 102, 0.18)',
      fill: 'rgba(198, 255, 198, 0.65)',
      textClass: 'text-psi-green-text',
      pillBgClass: 'bg-psi-green-soft/75',
      dotClass: 'bg-psi-green',
    };
  }
  if (score >= 50) {
    return {
      stroke: '#B95E00',
      trackStroke: 'rgba(185, 94, 0, 0.18)',
      fill: 'rgba(255, 220, 198, 0.7)',
      textClass: 'text-psi-amber',
      pillBgClass: 'bg-psi-amber-soft/80',
      dotClass: 'bg-psi-amber',
    };
  }
  return {
    stroke: '#BA1A1A',
    trackStroke: 'rgba(186, 26, 26, 0.18)',
    fill: 'rgba(255, 218, 214, 0.72)',
    textClass: 'text-psi-red',
    pillBgClass: 'bg-psi-red-soft/80',
    dotClass: 'bg-psi-red',
  };
}

interface AnalyzedScores {
  circles: Record<string, number>;
  agenticPassed: number;
  agenticTotal: number;
}

const DEFAULT_SCORES: AnalyzedScores = {
  circles: {
    performance: 100,
    accessibility: 100,
    'best-practices': 100,
    seo: 100,
  },
  agenticPassed: 3,
  agenticTotal: 3,
};

function generateRandomScores(): AnalyzedScores {
  const randomBelow70 = () => Math.floor(Math.random() * 48) + 22; // 22–69 (always < 70)
  const agenticTotal = Math.floor(Math.random() * 3) + 2; // 2, 3, or 4
  const agenticPassed = Math.floor(Math.random() * (agenticTotal - 1)) + 1; // 1..(total-1)

  return {
    circles: {
      performance: randomBelow70(),
      accessibility: randomBelow70(),
      'best-practices': randomBelow70(),
      seo: randomBelow70(),
    },
    agenticPassed,
    agenticTotal,
  };
}

const ANALYZE_STEPS = [
  { label: 'Connecting to site and loading resources...', progress: 22, delay: 0 },
  { label: 'Checking Core Web Vitals and render-blocking assets...', progress: 48, delay: 800 },
  { label: 'Auditing accessibility, best practices, and SEO signals...', progress: 74, delay: 1650 },
  { label: 'Evaluating agentic browsing checks...', progress: 92, delay: 2450 },
];
const ANALYZE_TOTAL_MS = 3200;

export default function PageSpeedCard({ onRequestAudit }: PageSpeedCardProps) {
  const [urlInput, setUrlInput] = useState('https://yourwebsite.com');
  const [analyzedUrl, setAnalyzedUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeStatus, setAnalyzeStatus] = useState<string>('');
  const [analyzeProgress, setAnalyzeProgress] = useState(0);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [selectedMetricId, setSelectedMetricId] = useState<string | null>(null);
  const [scores, setScores] = useState<AnalyzedScores>(DEFAULT_SCORES);
  const [arcFactor, setArcFactor] = useState(1);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, []);

  const selectedMetric: GaugeMetric | undefined = PAGE_SPEED_METRICS.find(
    (m) => m.id === selectedMetricId
  );

  const normalizeUrl = (raw: string): string | null => {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(withProtocol);
      if (!parsed.hostname.includes('.')) return null;
      return parsed.toString().replace(/\/$/, '');
    } catch {
      return null;
    }
  };

  const handleAnalyze = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const normalized = normalizeUrl(urlInput);
    if (!normalized) {
      setUrlError('Enter a valid website address (for example, https://example.com).');
      return;
    }

    clearAllTimers();
    const nextScores = generateRandomScores();
    setUrlError(null);
    setUrlInput(normalized);
    setAnalyzedUrl(null);
    setSelectedMetricId(null);
    setIsAnalyzing(true);
    setAnalyzeStatus(ANALYZE_STEPS[0].label);
    setAnalyzeProgress(ANALYZE_STEPS[0].progress);
    setArcFactor(ANALYZE_STEPS[0].progress / 100);

    ANALYZE_STEPS.slice(1).forEach((step) => {
      const id = window.setTimeout(() => {
        setAnalyzeStatus(step.label);
        setAnalyzeProgress(step.progress);
        setArcFactor(step.progress / 100);
      }, step.delay);
      timersRef.current.push(id);
    });

    const finishId = window.setTimeout(() => {
      setScores(nextScores);
      setArcFactor(1);
      setAnalyzeProgress(100);
      setAnalyzeStatus('');
      setIsAnalyzing(false);
      setAnalyzedUrl(normalized);
    }, ANALYZE_TOTAL_MS);
    timersRef.current.push(finishId);
  };

  const handleReset = () => {
    clearAllTimers();
    setIsAnalyzing(false);
    setAnalyzeStatus('');
    setAnalyzeProgress(0);
    setScores(DEFAULT_SCORES);
    setArcFactor(1);
    setAnalyzedUrl(null);
    setUrlError(null);
    setSelectedMetricId(null);
  };

  const handleMetricToggle = (id: string) => {
    if (isAnalyzing) return;
    setSelectedMetricId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl shadow-[0_1px_3px_rgba(25,28,35,0.08),0_8px_24px_rgba(25,28,35,0.05)] border border-light-outline-variant/50 flex flex-col gap-5 sm:gap-6 lg:gap-gutter-xl">
      <div className="flex flex-col gap-1">
        <p className="font-label text-label-md text-light-primary">Interactive portfolio demo</p>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          This preview uses illustrative sample scores. It does not run a live PageSpeed Insights test or retrieve data from the website entered.
        </p>
      </div>
      {/* URL Input + Analyze Bar */}
      <form onSubmit={handleAnalyze} className="flex flex-col gap-gutter-xs" noValidate>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
          <label className="flex-1">
            <span className="sr-only">Website URL</span>
            <input
              type="url"
              value={urlInput}
              disabled={isAnalyzing}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (urlError) setUrlError(null);
              }}
              placeholder="https://yourwebsite.com"
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 disabled:opacity-70 transition-colors duration-state-change"
            />
          </label>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="inline-flex items-center justify-center rounded-md bg-light-primary-container px-gutter-lg py-2.5 text-light-on-primary-container font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-primary disabled:opacity-75 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {isAnalyzing ? 'Preparing...' : 'Preview sample'}
          </button>
        </div>

        {isAnalyzing && (
          <div className="flex flex-col gap-1.5 pt-2" role="status" aria-live="polite">
            <div className="flex items-center justify-between gap-2">
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                {analyzeStatus}
              </p>
              <span className="font-mono tabular-nums text-label-sm text-light-primary shrink-0">
                {analyzeProgress}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-light-surface-container-high">
              <div
                className="h-full rounded-full bg-psi-blue transition-[width] duration-700 ease-out"
                style={{ width: `${analyzeProgress}%` }}
              />
            </div>
          </div>
        )}

        {urlError && (
          <p className="font-body text-body-sm text-light-error pt-1" role="alert">
            {urlError}
          </p>
        )}

        {analyzedUrl && !urlError && (
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Sample score preview for{' '}
              <span className="font-mono text-light-on-surface">{analyzedUrl}</span>
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer whitespace-nowrap"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => onRequestAudit(analyzedUrl)}
                className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-xs"
              >
                Request real audit
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        )}
      </form>

      {/* 4x Score Gauges + Agentic Browsing */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-3 lg:gap-gutter-md items-start">
        {PAGE_SPEED_METRICS.map((metric) => {
          const isSelected = selectedMetricId === metric.id;

          if (metric.type === 'circle') {
            const scoreValue = scores.circles[metric.id] ?? 100;
            const style = isAnalyzing ? getRatingStyle(100) : getRatingStyle(scoreValue);
            const filledRatio = (isAnalyzing ? 1 : scoreValue / 100) * arcFactor;
            const dashOffset = CIRCLE_CIRCUMFERENCE * (1 - filledRatio);

            return (
              <button
                key={metric.id}
                type="button"
                onClick={() => handleMetricToggle(metric.id)}
                aria-expanded={isSelected}
                className={`group flex flex-col items-center gap-gutter-sm text-center rounded-lg p-1.5 -m-1.5 transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isSelected ? 'bg-light-surface-container-low' : 'hover:bg-light-surface-container-low/70'
                }`}
              >
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg
                    viewBox="0 0 64 64"
                    className="h-16 w-16 -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r={CIRCLE_RADIUS}
                      fill={isAnalyzing ? 'rgba(236, 237, 247, 0.7)' : style.fill}
                      stroke={isAnalyzing ? 'rgba(114, 119, 133, 0.25)' : style.trackStroke}
                      strokeWidth="3"
                      className="transition-colors duration-300"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r={CIRCLE_RADIUS}
                      fill="none"
                      stroke={isAnalyzing ? '#1A73E8' : style.stroke}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={CIRCLE_CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      className="transition-[stroke-dashoffset,stroke] duration-500 ease-out"
                    />
                  </svg>
                  <span
                    className={`absolute font-mono tabular-nums text-title-lg font-normal transition-colors duration-300 ${
                      isAnalyzing ? 'text-light-on-surface-variant' : style.textClass
                    }`}
                  >
                    {isAnalyzing ? '...' : scoreValue}
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface leading-tight">
                  {metric.label}
                </span>
              </button>
            );
          }

          const agenticPercent = (scores.agenticPassed / scores.agenticTotal) * 100;
          const agenticStyle = getRatingStyle(agenticPercent);
          const agenticLabel = `${scores.agenticPassed}/${scores.agenticTotal}`;

          return (
            <button
              key={metric.id}
              type="button"
              onClick={() => handleMetricToggle(metric.id)}
              aria-expanded={isSelected}
              className={`col-span-2 sm:col-span-1 flex flex-col items-center gap-gutter-sm text-center rounded-lg p-1.5 -m-1.5 transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                isSelected ? 'bg-light-surface-container-low' : 'hover:bg-light-surface-container-low/70'
              }`}
            >
              <div className="flex h-16 items-center justify-center">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 transition-colors duration-300 ${
                    isAnalyzing ? 'bg-light-surface-container' : agenticStyle.pillBgClass
                  }`}
                >
                  <span
                    className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                      isAnalyzing ? 'bg-light-outline' : agenticStyle.dotClass
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono tabular-nums text-title-md font-normal transition-colors duration-300 ${
                      isAnalyzing ? 'text-light-on-surface-variant' : agenticStyle.textClass
                    }`}
                  >
                    {isAnalyzing ? '—' : agenticLabel}
                  </span>
                </span>
              </div>
              <span className="font-body text-body-sm text-light-on-surface leading-tight">
                {metric.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Expandable Audit Checklist Detail for Selected Metric */}
      {selectedMetric && (
        <div className="rounded-lg bg-light-surface-container-low p-gutter-md border border-light-outline-variant/50 flex flex-col gap-gutter-sm">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 className="font-title text-title-md text-light-on-surface">
                {selectedMetric.label} Focus
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {selectedMetric.focusArea}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedMetricId(null)}
              aria-label="Close metric details"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <ul className="flex flex-col gap-1.5">
            {selectedMetric.checks.map((check) => (
              <li key={check} className="flex items-start gap-2">
                <span
                  className="material-symbols-outlined text-[16px] text-light-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {check}
                </span>
              </li>
            ))}
          </ul>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onRequestAudit(analyzedUrl ?? urlInput, selectedMetric.label)}
              className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Discuss {selectedMetric.label} optimization
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      )}

      {/* PageSpeed Insights Scale Legend */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-light-outline-variant/50 pt-gutter-md">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-psi-green" aria-hidden="true" />
          <span className="font-mono tabular-nums text-body-sm text-light-on-surface-variant">
            90–100 Good
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-psi-amber" aria-hidden="true" />
          <span className="font-mono tabular-nums text-body-sm text-light-on-surface-variant">
            50–89 Needs Work
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-psi-red" aria-hidden="true" />
          <span className="font-mono tabular-nums text-body-sm text-light-on-surface-variant">
            0–49 Poor
          </span>
        </div>
      </div>
    </div>
  );
}
