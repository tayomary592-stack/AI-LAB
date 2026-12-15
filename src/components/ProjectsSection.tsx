export function ProjectsSection() {
  return (
    <section id="projects" className="bg-surface text-on-surface py-section lg:py-24">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-soft-cyan">
            Featured Projects
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] md:text-[40px] md:leading-[48px] md:tracking-[-0.5px] font-bold text-on-surface text-balance">
            Applied Research &amp; Real-World AI Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="p-gutter-lg rounded-[12px] border border-dashed border-outline-variant bg-surface flex items-center gap-gutter-md">
            <div className="w-11 h-11 rounded-[8px] bg-surface-variant text-on-surface-variant flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                layers
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                Additional Case Studies
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                Space reserved for upcoming AI software, automation, and NLP deployments.
              </p>
            </div>
          </div>

          <div className="p-gutter-lg rounded-[12px] border border-dashed border-outline-variant bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                Build With Heartico AI Labs
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                Have an AI initiative in mind? Discuss your requirements with our team.
              </p>
            </div>
            <a
              href="#hire-us"
              className="shrink-0 font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-soft-cyan hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan rounded-[4px]"
            >
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
