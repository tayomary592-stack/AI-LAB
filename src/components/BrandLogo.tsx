interface BrandLogoProps {
  size?: number;
  withGoldCenter?: boolean;
}

export function BrandLogo({ size = 36, withGoldCenter = true }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-gutter-sm shrink-0 whitespace-nowrap">
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          fill="#151B2A"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <path
          d="M11 10V26M25 10V26M11 18H25"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="11" cy="10" r="2.5" fill="#22D3EE" />
        <circle cx="25" cy="10" r="2.5" fill="#3B82F6" />
        <circle cx="18" cy="18" r="2.5" fill={withGoldCenter ? '#F5B700' : '#22D3EE'} />
        <circle cx="11" cy="26" r="2.5" fill="#3B82F6" />
        <circle cx="25" cy="26" r="2.5" fill="#22D3EE" />
      </svg>
      <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-deep-navy tracking-tight whitespace-nowrap">
        Heartico <span className="text-soft-cyan">AI Labs</span>
      </span>
    </div>
  );
}
