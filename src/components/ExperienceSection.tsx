import { EXPERIENCE_ROLES } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-8 lg:gap-gutter-xl">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-3 sm:gap-gutter-sm">
          <span className="inline-flex items-center rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">
            Experience
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Professional Experience
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            My professional experience combines website development, technical support,
            troubleshooting, and ongoing website optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-gutter-lg items-stretch">
          {EXPERIENCE_ROLES.map((role) => (
            <article
              key={role.id}
              className="h-full rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl border border-light-outline-variant/50 shadow-[0_1px_3px_rgba(25,28,35,0.06)] flex flex-col gap-4 sm:gap-gutter-md"
            >
              <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-psi-blue-soft text-light-primary">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {role.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface">{role.title}</h3>
                    <span className="font-mono tabular-nums text-mono-md text-light-primary">
                      {role.period}
                    </span>
                  </div>
                </div>
              </header>

              <p className="font-body text-body-md text-light-on-surface-variant">{role.summary}</p>

              <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Key Responsibilities
                </span>
                <ul className="flex flex-col gap-gutter-xs">
                  {role.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-[16px] text-light-primary mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
