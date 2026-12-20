import { useEffect, useState } from 'react';
import { APPROACH_STEPS, CASE_STUDIES, CaseStudy } from '../data/portfolioData';

interface CaseStudiesSectionProps {
  onSelectTopic: (topic: string) => void;
}

export default function CaseStudiesSection({ onSelectTopic }: CaseStudiesSectionProps) {
  const [activeStepId, setActiveStepId] = useState<string | null>(null);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!selectedStudy) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedStudy(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedStudy]);

  const activeStep = APPROACH_STEPS.find((step) => step.id === activeStepId) ?? null;

  return (
    <section
      id="case-studies"
      className="bg-light-surface py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-8 lg:gap-gutter-xl">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-3 sm:gap-gutter-sm">
          <span className="inline-flex items-center rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">
            Case Studies
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Turning Technical Challenges into Practical Solutions
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Every website comes with its own technical challenges. My approach is to investigate the
            root cause, identify opportunities for improvement, and implement solutions that support
            better website performance and reliability.
          </p>
        </div>

        {/* My Approach 5-Step Material Stepper */}
        <div className="rounded-xl bg-light-surface-container-low p-5 sm:p-gutter-lg border border-light-outline-variant/50 flex flex-col gap-4 sm:gap-gutter-md">
          <div className="flex items-center justify-between flex-wrap gap-gutter-sm">
            <span className="font-title text-title-md text-light-on-surface">My Approach</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Structured technical workflow from root-cause audit to monitoring
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-gutter-md">
            {APPROACH_STEPS.map((step, index) => {
              const isActive = activeStepId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepId((prev) => (prev === step.id ? null : step.id))}
                  aria-expanded={isActive}
                  className={`rounded-lg p-3.5 sm:p-gutter-md border flex items-center gap-3 sm:gap-gutter-md text-left transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                  } ${
                    isActive
                      ? 'bg-light-surface-container-lowest border-light-primary shadow-[0_1px_4px_rgba(0,91,191,0.12)]'
                      : 'bg-light-surface-container-lowest border-light-outline-variant/40 hover:border-light-primary/60'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-state-change ${
                      isActive
                        ? 'bg-light-primary-container text-light-on-primary-container'
                        : 'bg-psi-blue-soft text-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {step.icon}
                    </span>
                  </div>
                  <span className="font-title text-title-md text-light-on-surface">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {activeStep && (
            <div className="rounded-lg bg-light-surface-container-lowest px-3.5 py-2.5 border border-light-outline-variant/50 flex items-center justify-between gap-3">
              <p className="font-body text-body-sm leading-snug text-light-on-surface-variant m-0">
                <span className="font-title text-light-on-surface">{activeStep.title}:</span>{' '}
                {activeStep.summary}
              </p>
              <button
                type="button"
                onClick={() => setActiveStepId(null)}
                aria-label="Close step description"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-light-on-surface leading-none transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Featured Case Studies 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-gutter-lg items-stretch">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              onClick={() => setSelectedStudy(study)}
              className="group h-full rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl border border-light-outline-variant/50 shadow-[0_1px_3px_rgba(25,28,35,0.06)] flex flex-col gap-4 sm:gap-gutter-md transition-all duration-state-change ease-state-change hover:border-light-primary/60 hover:shadow-[0_4px_14px_rgba(25,28,35,0.08)] cursor-pointer"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="rounded-full bg-psi-blue-soft px-3 py-1 font-mono tabular-nums text-mono-md text-light-primary">
                  {study.indexLabel}
                </span>
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary"
                  aria-hidden="true"
                >
                  {study.icon}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {study.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty flex-1">
                {study.description}
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedStudy(study);
                }}
                className="inline-flex items-center gap-1 w-fit font-label text-label-md text-light-primary group-hover:underline cursor-pointer pt-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-xs"
              >
                View methodology
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/45 p-4 sm:p-gutter-md backdrop-blur-[2px]"
          onClick={() => setSelectedStudy(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl border border-light-outline-variant/60 shadow-[0_12px_40px_rgba(25,28,35,0.2)] flex flex-col gap-5 sm:gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="w-fit rounded-full bg-psi-blue-soft px-3 py-1 font-mono tabular-nums text-mono-md text-light-primary">
                  {selectedStudy.indexLabel}
                </span>
                <h3
                  id="case-study-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {selectedStudy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {selectedStudy.challenge}
            </p>

            <div className="rounded-lg bg-light-surface-container-low p-gutter-lg border border-light-outline-variant/40 flex flex-col gap-gutter-sm">
              <h4 className="font-title text-title-md text-light-on-surface">
                Diagnostic &amp; Implementation Steps
              </h4>
              <ol className="flex flex-col gap-gutter-sm">
                {selectedStudy.workflowSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-gutter-sm">
                    <span className="font-mono tabular-nums text-label-md text-light-primary mt-0.5 shrink-0">
                      0{i + 1}.
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h4 className="font-title text-title-md text-light-on-surface">Target Outcomes</h4>
              <ul className="flex flex-col gap-gutter-xs">
                {selectedStudy.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm border-t border-light-outline-variant/50 pt-gutter-md">
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                className="inline-flex items-center justify-center rounded-full bg-light-surface-container-high px-gutter-lg py-2.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-highest transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedStudy.title;
                  setSelectedStudy(null);
                  onSelectTopic(title);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary-container hover:bg-light-primary transition-colors cursor-pointer"
              >
                Discuss this area
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
