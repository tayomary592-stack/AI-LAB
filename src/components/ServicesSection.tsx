import { SERVICES } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const regularServices = SERVICES.filter((service) => !service.featured);
  const featuredServices = SERVICES.filter((service) => service.featured);

  return (
    <section
      id="services"
      className="bg-surface-variant text-on-surface py-section lg:py-24 border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-soft-cyan">
              Proposed Service Categories
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] md:text-[40px] md:leading-[48px] md:tracking-[-0.5px] font-bold text-on-surface text-balance">
              Intelligent Capabilities Built Around Your Goals
            </h2>
          </div>
          <p className="font-body text-[14px] leading-[20px] text-on-surface-variant max-w-sm">
            Explore our core AI engineering capabilities. Select any service to start a tailored
            project enquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {regularServices.map((service) => (
            <article
              key={service.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-[12px] bg-surface border border-outline-variant transition-colors duration-150 hover:border-royal-blue"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="w-11 h-11 rounded-[8px] bg-primary-container text-on-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                  {service.title}
                </h3>
                <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                  {service.description}
                </p>
              </div>
              <footer className="pt-gutter-sm">
                <a
                  href="#hire-us"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-gutter-xs font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-soft-cyan hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan rounded-[4px]"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </footer>
            </article>
          ))}

          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="md:col-span-2 lg:col-span-3 flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg p-gutter-lg rounded-[12px] bg-surface border border-outline-variant transition-colors duration-150 hover:border-royal-blue"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
                <div className="w-11 h-11 rounded-[8px] bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-[16px] leading-[24px] text-on-surface-variant max-w-prose text-pretty">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                <a
                  href="#hire-us"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-gutter-xs font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-soft-cyan hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan rounded-[4px] whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
