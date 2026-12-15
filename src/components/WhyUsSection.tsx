import { WHY_CHOOSE_US } from '../data/siteData';

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-deep-navy text-on-deep-navy py-section lg:py-24">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-soft-cyan">
            Why Choose Us
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] md:text-[40px] md:leading-[48px] md:tracking-[-0.5px] font-bold text-on-deep-navy text-balance">
            Built on Engineering Rigour and Practical Focus
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title}
              className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-[12px] bg-deep-navy-elevated border border-deep-navy-border"
            >
              <span className="material-symbols-outlined text-[22px] text-gold" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-deep-navy">
                {item.title}
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
