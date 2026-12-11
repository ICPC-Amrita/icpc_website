import React from "react";

interface GalleryArtworkProps {
  id: string;
}

export function GalleryArtwork({ id }: GalleryArtworkProps) {
  switch (id) {
    case "contest-hall":
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="260" fill="#F9F5ED" />
          <circle cx="320" cy="62" r="36" fill="#C64B2E" fillOpacity="0.82" />
          {/* Contest desks & workstations */}
          {[75, 165, 255].map((x, i) => (
            <g key={x}>
              <rect x={x} y="152" width="70" height="8" fill="#493023" />
              <rect x={x + 20} y="120" width="30" height="24" rx="2" stroke="#493023" strokeWidth="2" fill="#FFFFFF" />
              <line x1={x + 35} y1="144" x2={x + 35} y2="152" stroke="#493023" strokeWidth="2" />
              {/* Balloon */}
              <circle
                cx={x + 56}
                cy={88 - (i % 2) * 14}
                r="11"
                fill={i === 0 ? "#762333" : i === 1 ? "#D6A75C" : "#B72B1D"}
                fillOpacity="0.85"
              />
              <path
                d={`M${x + 56} ${99 - (i % 2) * 14} Q${x + 52} 125 ${x + 56} 152`}
                stroke="#493023"
                strokeWidth="1"
              />
            </g>
          ))}
          <line x1="28" y1="215" x2="372" y2="215" stroke="#493023" strokeWidth="2" />
          <path d="M40 215 L60 160 L340 160 L360 215" stroke="#D6A75C" strokeWidth="1.2" strokeDasharray="4 4" />
        </svg>
      );

    case "campus-view":
      return (
        <svg viewBox="0 0 400 320" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="320" fill="#F9F5ED" />
          <circle cx="290" cy="78" r="44" fill="#D6A75C" fillOpacity="0.35" />
          {/* Academic building with traditional pitched roof */}
          <polygon points="90,175 200,122 310,175" fill="#762333" fillOpacity="0.9" />
          <rect x="108" y="175" width="184" height="78" fill="#FFFFFF" stroke="#493023" strokeWidth="2" />
          {[132, 174, 216, 258].map((x) => (
            <path key={x} d={`M${x} 253 V206 C${x} 195, ${x + 18} 195, ${x + 18} 206 V253`} fill="#EFE7D8" stroke="#493023" strokeWidth="1.6" />
          ))}
          {/* Coconut palms */}
          <path d="M62 268 Q72 200 58 148" stroke="#493023" strokeWidth="4" strokeLinecap="round" />
          <path d="M58 148 Q30 135 16 152 M58 148 Q38 122 28 122 M58 148 Q84 128 96 146 M58 148 Q82 152 90 168" stroke="#493023" strokeWidth="2" strokeLinecap="round" />
          <path d="M342 268 Q334 210 348 158" stroke="#493023" strokeWidth="4" strokeLinecap="round" />
          <path d="M348 158 Q320 144 308 160 M348 158 Q374 140 388 156 M348 158 Q372 162 380 178" stroke="#493023" strokeWidth="2" strokeLinecap="round" />
          {/* Backwaters */}
          <path d="M24 276 Q120 268 200 276 T376 276" stroke="#D6A75C" strokeWidth="1.6" />
          <path d="M54 292 Q150 286 240 292 T350 292" stroke="#493023" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      );

    case "team-collab":
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="260" fill="#F9F5ED" />
          {/* Whiteboard with graph & complexity notation */}
          <rect x="64" y="42" width="272" height="132" fill="#FFFFFF" stroke="#493023" strokeWidth="2.2" />
          <circle cx="135" cy="94" r="14" stroke="#762333" strokeWidth="2" />
          <circle cx="195" cy="76" r="14" stroke="#762333" strokeWidth="2" />
          <circle cx="195" cy="130" r="14" stroke="#762333" strokeWidth="2" />
          <circle cx="255" cy="102" r="14" stroke="#C64B2E" strokeWidth="2" />
          <line x1="148" y1="88" x2="182" y2="79" stroke="#493023" strokeWidth="1.6" />
          <line x1="147" y1="102" x2="183" y2="123" stroke="#493023" strokeWidth="1.6" />
          <line x1="208" y1="82" x2="242" y2="96" stroke="#493023" strokeWidth="1.6" />
          <line x1="208" y1="124" x2="242" y2="108" stroke="#493023" strokeWidth="1.6" />
          {/* Three team silhouettes */}
          {[140, 200, 260].map((cx, idx) => (
            <g key={cx}>
              <circle cx={cx} cy="192" r="12" fill={idx === 1 ? "#762333" : "#493023"} />
              <path d={`M${cx - 22} 232 C${cx - 22} 212, ${cx + 22} 212, ${cx + 22} 232`} fill={idx === 1 ? "#762333" : "#493023"} />
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="260" fill="#F9F5ED" />
          {/* Auditorium arch & stage */}
          <path d="M56 218 V100 C56 48, 344 48, 344 100 V218" stroke="#D6A75C" strokeWidth="2" />
          <path d="M74 218 V108 C74 64, 326 64, 326 108 V218" stroke="#762333" strokeWidth="2" />
          {/* Trophy / Crest */}
          <path d="M174 104 H226 L216 146 C214 156, 186 156, 184 146 Z" fill="#D6A75C" fillOpacity="0.35" stroke="#762333" strokeWidth="2.2" />
          <line x1="200" y1="154" x2="200" y2="180" stroke="#762333" strokeWidth="3" />
          <rect x="176" y="180" width="48" height="10" fill="#762333" />
          {/* Stage steps */}
          <rect x="44" y="218" width="312" height="12" fill="#493023" />
        </svg>
      );
  }
}
