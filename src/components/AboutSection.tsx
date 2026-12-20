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
            Building Better Websites Through Technology and Optimization
          </h2>
          <div className="rounded-lg bg-light-surface-container-lowest p-5 sm:p-gutter-lg border border-light-outline-variant/50 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-light-primary shrink-0"
                aria-hidden="true"
              >
                workspace_premium
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                7+ Years Experience
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Combining WordPress development, technical support, performance tuning, and technical
              SEO for reliable web operations.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl border border-light-outline-variant/50 shadow-[0_1px_3px_rgba(25,28,35,0.06)] flex flex-col gap-4 sm:gap-gutter-md">
          <p className="font-body text-body-lg text-light-on-surface text-pretty">
            I&apos;m a Technical Specialist with over 7 years of experience working with WordPress
            development, website maintenance, technical support, and website optimization.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            My experience covers both the development and technical aspects of managing websites —
            from building and maintaining web pages to troubleshooting functionality issues,
            improving website performance, and ensuring reliable website operations.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            I enjoy identifying technical challenges, finding practical solutions, and continuously
            improving digital experiences. My approach combines technical problem-solving,
            attention to detail, and a commitment to delivering websites that are functional,
            accessible, and optimized for users.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            I&apos;m continuously expanding my knowledge of modern web technologies, technical SEO,
            automation, and performance optimization to stay aligned with the evolving digital
            landscape.
          </p>
        </div>
      </div>
    </section>
  );
}
