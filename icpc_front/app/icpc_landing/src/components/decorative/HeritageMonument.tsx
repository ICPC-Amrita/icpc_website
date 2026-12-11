import React from "react";

interface HeritageMonumentProps {
  className?: string;
  showSun?: boolean;
}

export function HeritageMonument({
  className = "",
  showSun = true,
}: HeritageMonumentProps) {
  return (
    <svg
      viewBox="0 0 1200 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Warm Terracotta Surya (Sun) behind the Great Stupa */}
      {showSun && (
        <g>
          <circle cx="845" cy="140" r="76" fill="#C64B2E" />
          <path
            d="M776 112 H914 M770 132 H920 M772 152 H918 M782 172 H908"
            stroke="#F9F5ED"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Birds in flight */}
      <path
        d="M478 118 C487 109, 496 112, 501 119 C507 111, 517 108, 526 115 C516 115, 507 120, 501 126 C495 120, 486 116, 478 118 Z"
        fill="#493023"
      />

      {/* Left Sacred Bodhi / Peepal Tree shading the Vihara Courtyard */}
      <g>
        <path
          d="M126 412 C132 362, 134 316, 125 256 C120 226, 112 200, 102 178"
          stroke="#493023"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M126 296 C100 270, 76 254, 48 242 M128 282 C158 258, 184 242, 212 232 M122 246 C98 220, 80 200, 68 178 M126 242 C150 216, 170 198, 186 176"
          stroke="#493023"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {[
          "M32 234 C20 216, 38 190, 62 196 C74 174, 106 176, 112 198 C130 206, 128 234, 106 242 C88 252, 46 250, 32 234 Z",
          "M68 180 C56 158, 80 132, 108 140 C122 118, 160 120, 170 144 C194 152, 190 184, 164 192 C142 204, 86 200, 68 180 Z",
          "M148 186 C138 164, 164 144, 190 152 C206 138, 238 150, 236 176 C252 192, 232 220, 204 216 C180 222, 154 204, 148 186 Z",
          "M88 226 C80 208, 104 190, 132 198 C150 188, 178 200, 174 222 C182 240, 156 254, 128 246 C104 248, 88 238, 88 226 Z",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="#493023"
            fillOpacity={i % 2 === 0 ? "0.92" : "0.84"}
            stroke="#F9F5ED"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Right Background Trees beyond the Monastic Wall */}
      <g>
        <path d="M1040 412 L1040 296 M1040 330 L1018 306 M1040 318 L1062 300" stroke="#493023" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M1004 302 C994 286, 1012 264, 1032 268 C1042 248, 1072 252, 1076 274 C1092 282, 1086 308, 1064 310 C1042 316, 1014 312, 1004 302 Z"
          fill="#493023"
          fillOpacity="0.86"
        />
        <path d="M1116 412 L1116 324 M1116 348 L1098 328 M1116 338 L1134 324" stroke="#493023" strokeWidth="3.5" strokeLinecap="round" />
        <path
          d="M1086 328 C1078 314, 1094 296, 1112 300 C1122 284, 1148 288, 1152 306 C1164 314, 1158 336, 1138 338 C1118 342, 1094 338, 1086 328 Z"
          fill="#493023"
          fillOpacity="0.8"
        />
      </g>

      {/* =====================================================================
          NALANDA & TAXILA MAHAVIHARA STEPPED BRICK UNIVERSITY COMPLEX
          ===================================================================== */}
      <g>
        {/* Central Great Stupa Dome (Sariputta / Dharmarajika Stupa Style) */}
        <path
          d="M626 112 C626 84, 714 84, 714 112 Z"
          fill="#EFE7D8"
          stroke="#493023"
          strokeWidth="2.2"
        />
        <rect x="614" y="112" width="112" height="12" fill="#F9F5ED" stroke="#493023" strokeWidth="2.2" />

        <path
          d="M578 186 C578 116, 762 116, 762 186 Z"
          fill="#F9F5ED"
          stroke="#493023"
          strokeWidth="2.6"
        />
        {/* Brick drum courses on main dome */}
        <path d="M585 168 Q670 156 755 168" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.55" />
        <path d="M598 150 Q670 138 742 150" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.55" />
        <path d="M618 134 Q670 124 722 134" stroke="#493023" strokeWidth="1" strokeOpacity="0.5" />

        {/* Recessed Chaitya / Buddha Niches on Stupa Drum */}
        {[614, 670, 726].map((nx, i) => (
          <g key={nx}>
            <path
              d={`M${nx - 10} 186 V164 C${nx - 10} 152, ${nx + 10} 152, ${nx + 10} 164 V186 Z`}
              fill={i === 1 ? "#762333" : "#493023"}
            />
            <path
              d={`M${nx - 5} 186 V167 C${nx - 5} 160, ${nx + 5} 160, ${nx + 5} 167 V186 Z`}
              fill="#F9F5ED"
            />
          </g>
        ))}

        {/* Corner Votive Stupas (Signature Nalanda Pyramid Corners) */}
        {[
          { x: 512, baseY: 222 },
          { x: 828, baseY: 222 },
        ].map((v, i) => (
          <g key={i}>
            <path
              d={`M${v.x - 24} ${v.baseY - 26} C${v.x - 24} ${v.baseY - 56}, ${v.x + 24} ${v.baseY - 56}, ${v.x + 24} ${v.baseY - 26} Z`}
              fill="#EFE7D8"
              stroke="#493023"
              strokeWidth="2.2"
            />
            <rect
              x={v.x - 28}
              y={v.baseY - 26}
              width="56"
              height="26"
              fill="#F9F5ED"
              stroke="#493023"
              strokeWidth="2.2"
            />
            <path
              d={`M${v.x - 8} ${v.baseY} V${v.baseY - 14} C${v.x - 8} ${v.baseY - 20}, ${v.x + 8} ${v.baseY - 20}, ${v.x + 8} ${v.baseY - 14} V${v.baseY} Z`}
              fill="#493023"
            />
          </g>
        ))}

        {/* Upper Brick Terrace with Pilastered Niches (Nalanda Facade) */}
        <rect x="470" y="186" width="400" height="36" fill="#EFE7D8" stroke="#493023" strokeWidth="2.4" />
        {[494, 534, 574, 614, 726, 766, 806, 846].map((px) => (
          <g key={px}>
            <rect x={px - 7} y="194" width="14" height="28" fill="#493023" fillOpacity="0.82" />
            <rect x={px - 3} y="198" width="6" height="24" fill="#F9F5ED" />
          </g>
        ))}

        {/* Middle Stepped Brick Terrace */}
        <rect x="404" y="222" width="532" height="44" fill="#F9F5ED" stroke="#493023" strokeWidth="2.4" />
        {[236, 250].map((y) => (
          <line key={y} x1="404" y1={y} x2="936" y2={y} stroke="#493023" strokeWidth="1" strokeOpacity="0.5" />
        ))}
        {[432, 472, 512, 552, 788, 828, 868, 908].map((px) => (
          <path
            key={px}
            d={`M${px - 9} 266 V240 C${px - 9} 232, ${px + 9} 232, ${px + 9} 240 V266 Z`}
            fill="#493023"
            fillOpacity="0.86"
          />
        ))}

        {/* Lower Monastic Vihara Wings (Scholar Cells & Colonnaded Courtyard) */}
        {/* Left Vihara Wing */}
        <rect x="176" y="266" width="248" height="72" fill="#EFE7D8" stroke="#493023" strokeWidth="2.4" />
        <rect x="168" y="260" width="260" height="10" fill="#762333" stroke="#493023" strokeWidth="1.8" />
        {[206, 248, 290, 332, 374].map((cx) => (
          <g key={cx}>
            <rect x={cx - 11} y="286" width="22" height="52" fill="#493023" />
            <rect x={cx - 6} y="291" width="12" height="47" fill="#6C5040" fillOpacity="0.45" />
          </g>
        ))}

        {/* Right Vihara Wing */}
        <rect x="916" y="266" width="164" height="72" fill="#EFE7D8" stroke="#493023" strokeWidth="2.4" />
        <rect x="912" y="260" width="174" height="10" fill="#762333" stroke="#493023" strokeWidth="1.8" />
        {[946, 988, 1030].map((cx) => (
          <g key={cx}>
            <rect x={cx - 11} y="286" width="22" height="52" fill="#493023" />
            <rect x={cx - 6} y="291" width="12" height="47" fill="#6C5040" fillOpacity="0.45" />
          </g>
        ))}

        {/* Central Sanctuary & Lecture Courtyard Terrace */}
        <rect x="424" y="266" width="492" height="72" fill="#F9F5ED" stroke="#493023" strokeWidth="2.4" />
        {/* Fine brick horizontal courses */}
        {[280, 294, 308, 322].map((y) => (
          <line key={y} x1="424" y1={y} x2="916" y2={y} stroke="#493023" strokeWidth="1" strokeOpacity="0.4" />
        ))}

        {/* Grand Brick Plinth Platform */}
        <rect x="148" y="338" width="956" height="74" fill="#F9F5ED" stroke="#493023" strokeWidth="2.6" />
        {[352, 366, 380, 394].map((y) => (
          <line key={y} x1="148" y1={y} x2="1104" y2={y} stroke="#493023" strokeWidth="1.1" strokeOpacity="0.45" />
        ))}
        {/* Alternating brick joints */}
        {Array.from({ length: 24 }).map((_, i) => {
          const x = 176 + i * 38;
          return (
            <g key={x} stroke="#493023" strokeWidth="1" strokeOpacity="0.35">
              <line x1={x} y1="338" x2={x} y2="366" />
              <line x1={x + 19} y1="366" x2={x + 19} y2="394" />
            </g>
          );
        })}

        {/* Monumental Central Nalanda Staircase ascending from Courtyard */}
        <g>
          <polygon
            points="572,412 612,222 728,222 768,412"
            fill="#EFE7D8"
            stroke="#493023"
            strokeWidth="2.5"
          />
          {Array.from({ length: 13 }).map((_, step) => {
            const y = 236 + step * 14;
            const x1 = 609 - step * 3;
            const x2 = 731 + step * 3;
            return (
              <g key={step}>
                <rect x={x1} y={y - 4.5} width={x2 - x1} height="4.5" fill="#493023" fillOpacity="0.82" />
                <line x1={x1} y1={y} x2={x2} y2={y} stroke="#493023" strokeWidth="1.5" />
              </g>
            );
          })}
        </g>

        {/* Ground Line */}
        <line x1="28" y1="412" x2="1172" y2="412" stroke="#493023" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
