import { TECHNOLOGY_CATEGORIES } from '../data/portfolioData';

export default function TechnologySection() {
  return (
    <section
      id="technology"
      className="bg-light-surface py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-8 lg:gap-gutter-xl">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-3 sm:gap-gutter-sm">
          <span className="inline-flex items-center rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">
            Technology
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Tools and Technologies Behind My Work
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            I work with a range of platforms and tools to develop, maintain, troubleshoot, and
            optimize websites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-gutter-lg items-stretch">
          {TECHNOLOGY_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className={`h-full ${category.colSpanClass} rounded-xl bg-light-surface-container-low p-5 sm:p-gutter-lg border border-light-outline-variant/50 flex flex-col gap-4 sm:gap-gutter-md`}
            >
              <header className="flex items-center gap-gutter-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-psi-blue-soft text-light-primary">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {category.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{category.title}</h3>
              </header>
              <div className="flex flex-wrap gap-gutter-sm">
                {category.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-light-surface-container-lowest px-3 py-1.5 font-label text-label-md text-light-on-surface border border-light-outline-variant/40"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
