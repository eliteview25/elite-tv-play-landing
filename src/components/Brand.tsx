const Brand = ({ href = "#inicio" }: { href?: string }) => (
  <a className="brand" href={href}>
    <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 11.5L29 20L16 28.5V11.5Z" fill="currentColor" />
      <path d="M11 13V27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
    <span>ELITE <span className="brand-sub">TV PLAY</span></span>
    <span className="sr-only"> — início</span>
  </a>
);
export default Brand;
