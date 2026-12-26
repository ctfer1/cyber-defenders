type RobotProps = {
  mood?: 'happy' | 'thinking' | 'celebrate';
  className?: string;
  label?: string;
};

export function Robot({ mood = 'happy', className = '', label = 'Bit, your friendly robot guide' }: RobotProps) {
  return (
    <svg className={`robot robot--${mood} ${className}`} viewBox="0 0 220 240" role="img" aria-label={label}>
      <defs>
        <linearGradient id="robot-head" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d8e9ff" />
        </linearGradient>
        <linearGradient id="robot-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fffe8" />
          <stop offset="1" stopColor="#08b8c9" />
        </linearGradient>
        <linearGradient id="robot-star" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff380" />
          <stop offset="1" stopColor="#ff9f1c" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="222" rx="61" ry="9" fill="#1b1154" opacity=".18" />
      <path d="M110 37V19" stroke="#31246b" strokeWidth="7" strokeLinecap="round" />
      <circle cx="110" cy="14" r="10.5" fill="#ffbe0b" stroke="#31246b" strokeWidth="5" />
      <path d="M44 97 22 112v33" fill="none" stroke="#31246b" strokeWidth="8" strokeLinecap="round" />
      <path d="m176 97 22 15v33" fill="none" stroke="#31246b" strokeWidth="8" strokeLinecap="round" />
      <circle cx="22" cy="151" r="12" fill="#ff5da2" stroke="#31246b" strokeWidth="5" />
      <circle cx="198" cy="151" r="12" fill="#ff5da2" stroke="#31246b" strokeWidth="5" />
      <rect x="56" y="131" width="108" height="84" rx="35" fill="url(#robot-body)" stroke="#31246b" strokeWidth="6" />
      <path d="m110 154 7 13 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2Z" fill="url(#robot-star)" stroke="#31246b" strokeWidth="4" strokeLinejoin="round" />
      <rect x="39" y="40" width="142" height="113" rx="45" fill="url(#robot-head)" stroke="#31246b" strokeWidth="6" />
      <rect x="53" y="62" width="114" height="66" rx="29" fill="#1e1650" />
      {mood === 'thinking' ? (
        <>
          <circle cx="84" cy="91" r="8.5" fill="#5effea" />
          <path d="M126 99v-16l11-5" fill="none" stroke="#5effea" strokeWidth="7" strokeLinecap="round" />
        </>
      ) : (
        <>
          <rect x="73" y="82" width="18" height="22" rx="9" fill="#5effea" />
          <rect x="129" y="82" width="18" height="22" rx="9" fill="#5effea" />
          <circle cx="67" cy="109" r="5" fill="#ff6fb5" opacity=".75" />
          <circle cx="153" cy="109" r="5" fill="#ff6fb5" opacity=".75" />
          <path d="M96 111q14 12 28 0" fill="none" stroke="#5effea" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )}
      <path d="m155 45-7-20M169 54l17-12" stroke="#ffd000" strokeWidth="6" strokeLinecap="round" className="robot-spark" />
    </svg>
  );
}
