const PROJECTS = [
  { name: "Accoras", url: "https://accoras.com.au", type: "Business website", focus: "WordPress maintenance, website updates, technical support" },
  { name: "SecureLux", url: "https://securelux.com.au", type: "Business website", focus: "Website maintenance, functionality checks, troubleshooting" },
  { name: "iHobby", url: "https://ihobby.com.au", type: "E-commerce / business website", focus: "WordPress support, content and website maintenance" },
  { name: "Gutter Knight", url: "https://gutterknight.com.au", type: "Service business website", focus: "Website maintenance, responsive checks, technical support" },
  { name: "Gutter Guard", url: "https://gutterguard.com.au", type: "Service business website", focus: "Website updates, functionality and quality assurance" },
  { name: "ABC Containers", url: "https://abccontainers.com.au", type: "Business website", focus: "WordPress maintenance, technical troubleshooting" },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-light-surface py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin">
      <div className="mx-auto max-w-[1200px] flex flex-col gap-8 lg:gap-gutter-xl">
        <header className="mx-auto max-w-3xl text-center flex flex-col items-center gap-3 sm:gap-gutter-sm">
          <span className="inline-flex items-center rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">Selected Websites</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">Websites I&apos;ve Helped Maintain</h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            A selection of websites I worked on in a maintenance and technical support capacity. The focus areas below describe the types of work performed, not quantified project results or sole ownership of the websites.
          </p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PROJECTS.map((project) => (
            <article key={project.name} className="rounded-xl bg-light-surface-container-lowest p-5 sm:p-gutter-lg border border-light-outline-variant/50 shadow-[0_1px_3px_rgba(25,28,35,0.06)] flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface">{project.name}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{project.type}</p>
                </div>
                <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">language</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant flex-1">{project.focus}</p>
              <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-1 font-label text-label-md text-light-primary hover:underline">
                Visit website <span className="material-symbols-outlined text-[16px]" aria-hidden="true">open_in_new</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
