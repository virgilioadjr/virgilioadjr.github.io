export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-gutter-xl items-start">
        <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-gutter-md">
          <span className="inline-flex w-fit items-center rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">
            About Me
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Building and Improving Websites with a Technical Mindset
          </h2>
          <div className="rounded-lg bg-light-surface-container-lowest p-5 sm:p-gutter-lg border border-light-outline-variant/50 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px] text-light-primary shrink-0" aria-hidden="true">
                workspace_premium
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                5+ Years of Experience
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              WordPress development, technical support, website maintenance, performance work, and technical SEO.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl border border-light-outline-variant/50 shadow-[0_1px_3px_rgba(25,28,35,0.06)] flex flex-col gap-4 sm:gap-gutter-md">
          <p className="font-body text-body-lg text-light-on-surface text-pretty">
            I&apos;m a WordPress Developer and Technical Specialist with over five years of experience in website development, maintenance, technical troubleshooting, and optimization.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            My work combines hands-on website implementation with the technical tasks that keep business websites reliable — from building responsive pages and maintaining WordPress installations to investigating performance issues, plugin conflicts, and functionality problems.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            I use tools such as Google Search Console, Google Analytics 4, PageSpeed Insights, GTmetrix, Ahrefs, SE Ranking, and Sucuri to investigate website health, performance, and technical SEO opportunities.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            My approach is practical and evidence-led: understand the issue, identify its likely cause, implement a measured fix, and validate the result across devices and user journeys.
          </p>
        </div>
      </div>
    </section>
  );
}
