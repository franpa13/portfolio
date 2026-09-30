interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

// Isotipo jujedev: un prompt de terminal "› j _"
export const LogoMark = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect x="1" y="1" width="62" height="62" rx="16" fill="#0f141b" stroke="#2D333B" strokeWidth="1.5" />
    <polyline points="13,22 23,32 13,42" fill="none" stroke="#60a5fa" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="36" cy="15.5" r="3.6" fill="#fff" />
    <path d="M36 25 V41 Q36 50 27.5 50" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="44" y1="47" x2="52" y2="47" stroke="#60a5fa" strokeWidth="5.5" strokeLinecap="round" />
  </svg>
);

export const Logo = ({ size = 32, showWordmark = true, className = "" }: LogoProps) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <LogoMark size={size} />
    {showWordmark && (
      <span className="text-lg font-extrabold tracking-tight text-white leading-none">
        juje<span className="text-gray-400">dev</span>
      </span>
    )}
  </span>
);
