import { ABOUT_PILLARS } from '../data/siteData';

export function AboutSection() {
  return (
    <section id="about" className="bg-surface text-on-surface py-section lg:py-24">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-soft-cyan">
              About Heartico AI Labs
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] md:text-[40px] md:leading-[48px] md:tracking-[-0.5px] font-bold text-on-surface text-balance">
              Engineering Practical Artificial Intelligence for Real-World Impact
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
              Heartico AI Labs is an artificial intelligence and technology company dedicated to
              designing and building intelligent software systems. We partner with forward-thinking
              businesses, organisations, and individuals to transform complex operational and
              communication challenges into dependable digital products.
            </p>
            <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
              From custom machine learning applications to specialized language translation
              technologies, our engineering approach balances research-driven innovation with clean,
              maintainable software delivery.
            </p>
          </div>
        </div>

        {/* Mission, Vision, Commitment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {ABOUT_PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-[16px] bg-surface-variant border border-outline-variant"
            >
              <header className="flex items-center gap-gutter-md">
                <div className="w-11 h-11 rounded-[8px] bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </div>
                <h3 className="font-title text-[22px] leading-[28px] font-semibold text-on-surface">
                  {pillar.title}
                </h3>
              </header>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
