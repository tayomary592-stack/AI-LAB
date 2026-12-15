import { useState } from 'react';
import { HERO_IMAGE_HOTLINK, HERO_IMAGE_LOCAL } from '../data/siteData';

export function HeroSection() {
  const [imgSrc, setImgSrc] = useState<string>(HERO_IMAGE_HOTLINK);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  const handleImageError = () => {
    if (imgSrc !== HERO_IMAGE_LOCAL) {
      setImgSrc(HERO_IMAGE_LOCAL);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-deep-navy text-on-deep-navy py-section lg:py-24"
    >
      {/* Subtle Animated Background Node Network */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g className="hero-line-pulse" stroke="#2563EB" strokeWidth="1">
          <line x1="80" y1="120" x2="310" y2="240" />
          <line x1="310" y1="240" x2="560" y2="110" />
          <line x1="310" y1="240" x2="220" y2="520" />
          <line x1="920" y1="90" x2="1180" y2="210" />
          <line x1="1180" y1="210" x2="1360" y2="480" />
          <line x1="920" y1="90" x2="1040" y2="540" />
        </g>
        <circle className="hero-node-float" cx="80" cy="120" r="4" fill="#22D3EE" />
        <circle className="hero-node-float-delayed" cx="310" cy="240" r="5" fill="#3B82F6" />
        <circle className="hero-node-float" cx="560" cy="110" r="3.5" fill="#22D3EE" />
        <circle className="hero-node-float-delayed" cx="220" cy="520" r="4" fill="#2563EB" />
        <circle className="hero-node-float" cx="920" cy="90" r="4" fill="#22D3EE" />
        <circle className="hero-node-float-delayed" cx="1180" cy="210" r="5" fill="#3B82F6" />
        <circle className="hero-node-float" cx="1360" cy="480" r="4" fill="#F5B700" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-gold">
            Artificial Intelligence &amp; Software Engineering
          </span>

          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] md:text-[56px] md:leading-[62px] md:tracking-[-1px] font-bold text-on-deep-navy text-balance">
            Turning Ideas Into Intelligent Solutions.
          </h1>

          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
            We build innovative AI-powered technologies that help businesses solve problems, improve
            operations and create new possibilities.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#hire-us"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-[8px] bg-royal-blue text-on-royal-blue font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan whitespace-nowrap shrink-0"
            >
              <span>Hire Us</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-[8px] border border-deep-navy-border bg-deep-navy-elevated text-on-deep-navy font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 hover:border-soft-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-cyan whitespace-nowrap shrink-0"
            >
              <span>Explore Our Services</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[16px] overflow-hidden border border-deep-navy-border bg-deep-navy-elevated p-gutter-sm">
            {!imgFailed ? (
              <img
                src={imgSrc}
                onError={handleImageError}
                referrerPolicy="no-referrer"
                alt="Abstract interconnected digital neural network representing Heartico AI Labs intelligence systems"
                className="w-full h-72 sm:h-80 lg:h-96 object-cover rounded-[12px]"
              />
            ) : (
              <div
                role="img"
                aria-label="Abstract interconnected digital neural network representing Heartico AI Labs intelligence systems"
                className="w-full h-72 sm:h-80 lg:h-96 rounded-[12px] bg-gradient-to-br from-deep-navy via-primary-container/50 to-deep-navy-elevated border border-deep-navy-border flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center"
              >
                <span
                  className="material-symbols-outlined text-[48px] text-soft-cyan"
                  aria-hidden="true"
                >
                  hub
                </span>
                <span className="font-title text-[18px] font-semibold text-on-deep-navy">
                  Heartico AI Intelligence Architecture
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
