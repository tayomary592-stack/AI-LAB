import { PROCESS_STEPS } from '../data/siteData';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-surface-variant text-on-surface py-section lg:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-soft-cyan">
            Our Development Process
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] md:text-[40px] md:leading-[48px] md:tracking-[-0.5px] font-bold text-on-surface text-balance">
            Five Structured Steps From Concept to Deployment
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-5 gap-gutter-md items-stretch">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-[12px] bg-surface border border-outline-variant"
            >
              <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-gold tabular-nums">
                {item.step}
              </span>
              <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                {item.title}
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
