import { NAV_LINKS, SUPPORT_EMAIL } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

const FOOTER_SERVICES = [
  { label: 'AI Software Development', value: 'AI Software Development' },
  { label: 'AI-Powered Language Translation', value: 'AI-Powered Language Translation' },
  { label: 'AI Chatbots & Virtual Assistants', value: 'AI Chatbots and Virtual Assistants' },
  { label: 'Natural Language Processing', value: 'Natural Language Processing' },
  { label: 'AI Automation & ML', value: 'AI Automation' },
];

export function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="bg-deep-navy text-on-deep-navy border-t border-deep-navy-border pt-section pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          {/* Brand Summary */}
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <BrandLogo size={32} withGoldCenter={false} />
            <p className="font-body text-[14px] leading-[20px] text-on-surface-variant max-w-xs">
              An artificial intelligence and technology company turning ideas into intelligent,
              practical software solutions.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-deep-navy">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-gutter-xs">
              {NAV_LINKS.slice(0, 5).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-body text-[14px] leading-[20px] text-on-surface-variant hover:text-soft-cyan transition-colors duration-150"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#hire-us"
                className="font-body text-[14px] leading-[20px] text-on-surface-variant hover:text-soft-cyan transition-colors duration-150"
              >
                Hire Us
              </a>
            </nav>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-deep-navy">
              Services
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <a
                    href="#services"
                    onClick={() => onSelectService(service.value)}
                    className="font-body text-[14px] leading-[20px] text-on-surface-variant hover:text-soft-cyan transition-colors duration-150"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Email */}
          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-deep-navy">
              Contact
            </h3>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-body text-[14px] leading-[20px] text-soft-cyan hover:underline break-all"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-deep-navy-border flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
            © 2026 Heartico AI Labs. All rights reserved.
          </p>
          <p className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-on-surface-variant">
            Turning Ideas Into Intelligent Solutions.
          </p>
        </div>
      </div>
    </footer>
  );
}
