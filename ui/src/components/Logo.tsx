/**
 * Logo di Haedus: esplosione viola, cerchio scuro, foglio con forma d'onda.
 * Stesso disegno di docs/assets/logo.svg e dell'icona dell'app; inline per scalare senza file esterni.
 */
export function Logo({ size = 22 }: { size?: number }) {
  const spikes = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="haedus-logo-facet-l" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a97cf7" />
          <stop offset="1" stopColor="#7b41e0" />
        </linearGradient>
        <linearGradient id="haedus-logo-facet-r" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#6526c4" />
        </linearGradient>
        <g id="haedus-logo-burst-long">
          <path d="M256 14 L212 198 L256 220 Z" fill="url(#haedus-logo-facet-l)" />
          <path d="M256 14 L256 220 L300 198 Z" fill="url(#haedus-logo-facet-r)" />
        </g>
        <g id="haedus-logo-burst-short">
          <path d="M256 54 L220 198 L256 214 Z" fill="url(#haedus-logo-facet-l)" />
          <path d="M256 54 L256 214 L292 198 Z" fill="url(#haedus-logo-facet-r)" />
        </g>
      </defs>
      {spikes.map((angle, i) => (
        <use
          key={angle}
          href={i % 2 === 0 ? '#haedus-logo-burst-long' : '#haedus-logo-burst-short'}
          transform={`rotate(${angle} 256 256)`}
        />
      ))}
      <circle cx="256" cy="256" r="92" fill="#1b1030" stroke="#0b0614" strokeWidth="13" />
      <path
        d="M218 182 H282 L308 208 V316 A14 14 0 0 1 294 330 H218 A14 14 0 0 1 204 316 V196 A14 14 0 0 1 218 182 Z"
        fill="#8f5cf7"
      />
      <path d="M282 182 L308 208 H282 Z" fill="#5b21b6" />
      <g stroke="#1b1030" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M222 208 H282" />
        <path d="M222 226 H270" />
        <path d="M196 262 H214 L222 246 L232 278 L242 238 L252 288 L262 248 L270 262 H316" />
        <path d="M222 292 H288" />
        <path d="M222 310 H272" />
      </g>
    </svg>
  );
}
