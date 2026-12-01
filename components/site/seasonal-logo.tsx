"use client";

import { useEffect, useState, type ReactNode } from "react";
import { isChristmasSeason } from "@/lib/seasonal";
import styles from "./seasonal-logo.module.css";

// A small Santa Claus standing at the right of the Space logo, leaning on it, while snow falls gently and settles.
// The logo itself is untouched; the layer is decorative (aria-hidden) and is decided in the visitor's browser,
// so a static build never freezes it on or off. Original vector drawing, no external art.
const flakes = [
  { x: 14, y: 16, r: 3.6, d: 0 }, { x: 46, y: 4, r: 2.4, d: .6 }, { x: 84, y: 92, r: 2.2, d: 1.1 },
  { x: 6, y: 64, r: 2.8, d: .3 }, { x: 150, y: 96, r: 2.4, d: .9 }, { x: 120, y: 2, r: 2.6, d: .45 },
  { x: 30, y: 94, r: 2.2, d: 1.3 }, { x: 168, y: 10, r: 3, d: .75 },
];

export function SeasonalLogo({ children }: Readonly<{ children: ReactNode }>) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    // Read the visitor's date after hydration; the server cannot know it for a prerendered page.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(isChristmasSeason(new Date()));
  }, []);

  return (
    <span className={styles.wrap} data-season={active ? "navidad" : undefined}>
      {children}
      {active && <svg className={styles.layer} viewBox="0 0 200 103" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="sl-red" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e2453c" /><stop offset="1" stopColor="#a61e24" /></linearGradient>
          <radialGradient id="sl-fur" cx="40%" cy="35%" r="70%"><stop stopColor="#ffffff" /><stop offset="1" stopColor="#dfe6ef" /></radialGradient>
          <radialGradient id="sl-skin" cx="40%" cy="35%" r="70%"><stop stopColor="#f8d9bf" /><stop offset="1" stopColor="#e7b48f" /></radialGradient>
        </defs>

        {/* Santa: stands on the line of the logo's bottom, his left hand resting on the right end of the ellipse. */}
        <g className={styles.santa} transform="translate(183 6) scale(.8)">
          <ellipse cx="30" cy="92" rx="22" ry="3" fill="#17233b" fillOpacity=".18" />
          {/* boots and legs */}
          <rect x="17" y="74" width="9" height="11" fill="url(#sl-red)" />
          <rect x="31" y="74" width="9" height="11" fill="url(#sl-red)" />
          <rect x="13" y="83" width="14" height="7" rx="3.5" fill="#1d2330" />
          <rect x="30" y="83" width="14" height="7" rx="3.5" fill="#1d2330" />
          {/* body, fur trim and belt */}
          <path d="M13 47 Q10 70 15 76 L42 76 Q47 70 43 47 Q36 42 28 42 Q20 42 13 47 Z" fill="url(#sl-red)" />
          <rect x="12" y="72" width="33" height="5" rx="2.5" fill="url(#sl-fur)" />
          <rect x="26" y="46" width="5" height="26" fill="url(#sl-fur)" />
          <rect x="12" y="60" width="33" height="6" fill="#1d2330" />
          <rect x="24" y="59" width="9" height="8" rx="1.5" fill="none" stroke="#e0bf8b" strokeWidth="2" />
          {/* right arm on the hip */}
          <path d="M42 50 Q52 56 46 64" stroke="url(#sl-red)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="45" cy="64" r="3.6" fill="#f5f7fb" />
          {/* left arm reaching out to lean on the logo */}
          <path d="M15 50 Q6 46 -2 40" stroke="url(#sl-red)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="-3" cy="39" r="4" fill="#f5f7fb" />
          {/* head: face, beard, moustache, hat */}
          <circle cx="28" cy="31" r="9.5" fill="url(#sl-skin)" />
          <circle cx="24.5" cy="29.5" r="1.1" fill="#1d2330" />
          <circle cx="31.5" cy="29.5" r="1.1" fill="#1d2330" />
          <circle cx="22.5" cy="33" r="1.8" fill="#ef9a8c" fillOpacity=".7" />
          <circle cx="33.5" cy="33" r="1.8" fill="#ef9a8c" fillOpacity=".7" />
          <path d="M17 32 Q18 53 28 55 Q38 53 39 32 Q34 40 28 40 Q22 40 17 32 Z" fill="url(#sl-fur)" />
          <path d="M22 37 Q25 34 28 37 Q31 34 34 37 Q31 40 28 38 Q25 40 22 37 Z" fill="#ffffff" stroke="#dfe6ef" strokeWidth=".5" />
          <path d="M16 24 Q20 4 38 6 Q50 8 54 20 L49 22 Q45 15 39 15 Q27 14 22 25 Z" fill="url(#sl-red)" />
          <rect x="15" y="21" width="27" height="7" rx="3.5" fill="url(#sl-fur)" />
          <circle cx="53" cy="22" r="4.2" fill="url(#sl-fur)" />
        </g>

        {/* Snow: each flake drifts down gently and settles in place. */}
        <g className={styles.flakes}>
          {flakes.map((flake, index) => (
            <g key={index} transform={`translate(${flake.x} ${flake.y})`}>
              <g className={styles.flake} style={{ animationDelay: `${flake.d}s` }}>
                <circle r={flake.r} fill="#ffffff" stroke="#9fb6d9" strokeWidth=".6" />
                <path d={`M0 ${-flake.r * 1.7} V${flake.r * 1.7} M${-flake.r * 1.5} ${-flake.r * .85} L${flake.r * 1.5} ${flake.r * .85} M${-flake.r * 1.5} ${flake.r * .85} L${flake.r * 1.5} ${-flake.r * .85}`} fill="none" stroke="#c9d9f2" strokeWidth=".8" strokeLinecap="round" />
              </g>
            </g>
          ))}
        </g>
      </svg>}
    </span>
  );
}
