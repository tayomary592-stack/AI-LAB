import { useState } from 'react';
import { NAV_LINKS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-deep-navy border-b border-deep-navy-border">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={handleNavClick}
          className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan rounded-[8px]"
        >
          <BrandLogo size={36} withGoldCenter />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-deep-navy hover:text-soft-cyan hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#hire-us"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-[8px] bg-royal-blue text-on-royal-blue font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan whitespace-nowrap shrink-0"
          >
            Hire Us
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-deep-navy-border bg-deep-navy-elevated text-on-deep-navy transition-colors duration-150 hover:border-soft-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-deep-navy-elevated border-t border-deep-navy-border px-page-margin py-gutter-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="font-label text-[15px] leading-[20px] font-semibold text-on-deep-navy py-1.5 hover:text-soft-cyan transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#hire-us"
              onClick={handleNavClick}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-3 rounded-[8px] bg-royal-blue text-on-royal-blue font-label text-[15px] leading-[20px] font-semibold hover:bg-primary-container transition-colors duration-150"
            >
              Hire Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
