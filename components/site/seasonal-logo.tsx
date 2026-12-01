"use client";

import { useEffect, useState, type ReactNode } from "react";
import { isChristmasSeason } from "@/lib/seasonal";
import styles from "./seasonal-logo.module.css";

// Draws a Santa hat and a few snowflakes over the Space logo during the Christmas season.
// The logo itself is untouched; the layer is decorative (aria-hidden) and is decided in the visitor's browser,
// so a static build never freezes it on or off.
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
          <linearGradient id="sl-hat" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e2453c" /><stop offset="1" stopColor="#a61e24" /></linearGradient>
          <radialGradient id="sl-fur" cx="40%" cy="35%" r="70%"><stop stopColor="#ffffff" /><stop offset="1" stopColor="#dfe6ef" /></radialGradient>
        </defs>
        {/* Santa hat resting on the top of the S. */}
        <g className={styles.hat} transform="translate(114 -6) rotate(16) scale(.86)">
          <path d="M6 30 C14 12 30 2 50 4 C62 6 70 16 74 30 L78 26 C80 36 72 40 66 34 Z" fill="url(#sl-hat)" />
          <path d="M6 30 C14 12 30 2 50 4 C38 10 30 20 28 30 Z" fill="#ffffff" fillOpacity=".12" />
          <rect x="0" y="27" width="62" height="11" rx="5.5" fill="url(#sl-fur)" />
          <circle cx="76" cy="36" r="7" fill="url(#sl-fur)" />
        </g>
        {/* Snowflakes around the logo. */}
        <g className={styles.flakes} fill="#ffffff" stroke="#9fb6d9" strokeWidth=".6">
          {[[10, 14, 4], [2, 62, 3], [186, 30, 3], [198, 70, 3.2], [24, 92, 2.4], [62, 6, 2.4], [178, 96, 2.4]].map(([x, y, r], index) => (
            <g key={index} transform={`translate(${x} ${y})`} style={{ animationDelay: `${index * .18}s` }}>
              <circle r={r} />
              <path d={`M0 ${-r * 1.7} V${r * 1.7} M${-r * 1.5} ${-r * .85} L${r * 1.5} ${r * .85} M${-r * 1.5} ${r * .85} L${r * 1.5} ${-r * .85}`} fill="none" stroke="#c9d9f2" strokeWidth=".8" strokeLinecap="round" />
            </g>
          ))}
        </g>
      </svg>}
    </span>
  );
}
