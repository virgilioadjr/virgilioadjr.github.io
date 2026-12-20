import { FormEvent, useEffect, useRef, useState } from 'react';
import { GaugeMetric, PAGE_SPEED_METRICS } from '../data/portfolioData';

interface PageSpeedCardProps {
  onRequestAudit: (url: string, metricLabel?: string) => void;
}

const CIRCLE_RADIUS = 29;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

export default function PageSpeedCard({ onRequestAudit }: PageSpeedCardProps) {
  const [urlInput, setUrlInput] = useState('https://yourwebsite.com');
  const [analyzedUrl, setAnalyzedUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [selectedMetricId, setSelectedMetricId] = useState<string | null>(null);
  const [progress, setProgress] = useState(1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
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

    setUrlError(null);
    setUrlInput(normalized);
    setIsAnalyzing(true);
    setProgress(0.18);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setProgress(1);
      setIsAnalyzing(false);
      setAnalyzedUrl(normalized);
    }, 520);
  };

  const handleMetricToggle = (id: string) => {
    setSelectedMetricId((prev) => (prev === id ? null : id));
  };

  const dashOffset = CIRCLE_CIRCUMFERENCE * (1 - progress);

  return (
    <div className="rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl shadow-[0_1px_3px_rgba(25,28,35,0.08),0_8px_24px_rgba(25,28,35,0.05)] border border-light-outline-variant/50 flex flex-col gap-5 sm:gap-6 lg:gap-gutter-xl">
      {/* URL Input + Analyze Bar */}
      <form onSubmit={handleAnalyze} className="flex flex-col gap-gutter-xs" noValidate>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
          <label className="flex-1">
            <span className="sr-only">Website URL</span>
            <input
              type="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (urlError) setUrlError(null);
              }}
              placeholder="https://yourwebsite.com"
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors duration-state-change"
            />
          </label>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="inline-flex items-center justify-center rounded-md bg-light-primary-container px-gutter-lg py-2.5 text-light-on-primary-container font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-primary disabled:opacity-75 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {isAnalyzing ? 'Checking...' : 'Analyze'}
          </button>
        </div>

        {urlError && (
          <p className="font-body text-body-sm text-light-error pt-1" role="alert">
            {urlError}
          </p>
        )}

        {analyzedUrl && !urlError && (
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Benchmark target set for{' '}
              <span className="font-mono text-light-on-surface">{analyzedUrl}</span>
            </p>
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
        )}
      </form>

      {/* 4x 100 Score Gauges + 3/3 Agentic Browsing */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-3 lg:gap-gutter-md items-start">
        {PAGE_SPEED_METRICS.map((metric) => {
          const isSelected = selectedMetricId === metric.id;

          if (metric.type === 'circle') {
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
                      fill="rgba(198, 255, 198, 0.65)"
                      stroke="rgba(0, 204, 102, 0.18)"
                      strokeWidth="3"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r={CIRCLE_RADIUS}
                      fill="none"
                      stroke="#00CC66"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={CIRCLE_CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      className="transition-[stroke-dashoffset] duration-500 ease-out"
                    />
                  </svg>
                  <span className="absolute font-mono tabular-nums text-title-lg font-normal text-psi-green-text">
                    {isAnalyzing ? '...' : metric.value}
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface leading-tight">
                  {metric.label}
                </span>
              </button>
            );
          }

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
                <span className="inline-flex items-center gap-2 rounded-full bg-psi-green-soft/75 px-3.5 py-2">
                  <span className="h-3 w-3 rounded-full bg-psi-green" aria-hidden="true" />
                  <span className="font-mono tabular-nums text-title-md font-normal text-psi-green-text">
                    {isAnalyzing ? '—' : metric.value}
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
