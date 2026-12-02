export function SignatureSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mr. VIKKY signature"
      role="img"
    >
      {/* Fluid handwritten cursive 'Mr. VIKKY' calligraphy paths */}
      <path
        d="M8 43C13 28 19 14 23 12C25 11 25 25 26 35C30 25 36 14 40 12C42 11 40 31 40 41C41 44 46 35 49 29C51 28 54 30 57 29C55 34 55 39 58 41C60 42 63 39 65 36"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-signature"
      />
      <path
        d="M77 18C79 14 81 14 82 18C85 27 88 38 90 42C92 44 94 40 97 34C102 25 108 16 114 11"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-signature"
      />
      <path
        d="M111 38C114 36 117 32 119 29C118 34 117 40 120 42C124 43 130 31 135 15C133 26 130 37 129 42C132 35 138 29 141 30C143 31 137 35 134 36C138 37 141 42 145 42C149 42 155 31 160 15C158 26 155 37 154 42C157 35 163 29 166 30C168 31 162 35 159 36C163 37 166 42 170 42C174 42 178 35 181 29C180 34 180 40 184 41C188 42 193 35 197 29C194 40 190 51 184 56C180 59 177 56 180 51C185 44 199 38 212 35"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-signature"
      />
      {/* Period after 'Mr' and delicate dot above 'i' */}
      <circle cx="68" cy="41" r="1.5" fill="currentColor" />
      <circle cx="121" cy="21" r="1.5" fill="currentColor" />
    </svg>
  );
}
