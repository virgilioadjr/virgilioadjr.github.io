import { SERVICES } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-light-surface-container-low py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-8 lg:gap-gutter-xl">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-3 sm:gap-gutter-sm">
          <span className="inline-flex items-center rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">
            Services
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Technical Solutions That Keep Websites Running at Their Best
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            I provide technical website support and optimization focused on improving functionality,
            performance, reliability, and overall user experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={`h-full ${service.colSpanClass} rounded-xl bg-light-surface-container-lowest p-5 sm:p-gutter-lg border border-light-outline-variant/50 shadow-[0_1px_3px_rgba(25,28,35,0.06)] flex flex-col gap-4 sm:gap-gutter-md`}
            >
              <header className="flex items-center gap-gutter-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-psi-blue-soft text-light-primary">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">{service.title}</h3>
              </header>

              <ul
                className={
                  service.twoColumnList
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-sm flex-1'
                    : 'flex flex-col gap-gutter-sm flex-1'
                }
              >
                {service.items.map((item, idx) => (
                  <li
                    key={item}
                    className={`flex items-start gap-gutter-sm ${
                      service.twoColumnList && idx === service.items.length - 1
                        ? 'sm:col-span-2'
                        : ''
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[18px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-gutter-xs border-t border-light-outline-variant/35">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-xs"
                >
                  Inquire about this service
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
