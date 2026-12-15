import { CONTACT_CHANNELS, SUPPORT_EMAIL } from '../data/siteData';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-surface-variant text-on-surface py-section border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-soft-cyan">
            Contact Us
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] font-semibold text-on-surface">
            Direct Support &amp; General Enquiries
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant">
            For further enquiries, contact:{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-soft-cyan font-semibold hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
          <div className="pt-gutter-xs">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[8px] bg-royal-blue text-on-royal-blue font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-blue whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
              <span>Contact Support</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          {CONTACT_CHANNELS.map((channel) => (
            <div
              key={channel.title}
              className="p-gutter-md rounded-[12px] bg-surface border border-outline-variant flex flex-col gap-gutter-xs"
            >
              <span
                className="material-symbols-outlined text-[22px] text-soft-cyan"
                aria-hidden="true"
              >
                {channel.icon}
              </span>
              <h3 className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-surface">
                {channel.title}
              </h3>
              <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                {channel.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
