"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { seasonFor, type Season } from "@/lib/seasonal";
import styles from "./seasonal-logo.module.css";

// Seasonal decoration for the Space logo (owner and Dario, 2026-12-01):
// · Navidad: Santa Claus standing against the logo, snow falling.
// · Año Nuevo 2027: golden "2027" beside the logo, small fireworks and confetti.
// · Reyes: three crowns resting on the logo (cartoon style like Santa), the guiding star, golden sparkles.
// Decorative only (aria-hidden). Decided in the visitor's browser, so a static build never freezes it.
// Santa illustration: Vecteezy.com (free license; credit in the footer while it shows). New Year and Reyes are
// original vector drawings.
export const santaImage = { src: "/assets/seasonal/santa.webp", width: 239, height: 420 } as const;

function useSeason() {
  const [season, setSeason] = useState<Season | null>(null);
  useEffect(() => {
    // The visitor's date is only known after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSeason(seasonFor(new Date()));
  }, []);
  return season;
}

const particles = [
  { x: 6, s: 7, d: 0, t: 7.5 }, { x: 18, s: 5, d: 2.4, t: 9 }, { x: 31, s: 6, d: 4.8, t: 8 },
  { x: 44, s: 4, d: 1.2, t: 10 }, { x: 57, s: 6, d: 3.6, t: 8.5 }, { x: 69, s: 5, d: .6, t: 9.5 },
  { x: 82, s: 7, d: 5.4, t: 7.8 }, { x: 94, s: 4, d: 3, t: 10.5 },
];
const confettiColors = ["#e0bf8b", "#3b598d", "#e2453c", "#6f8fc4", "#f3d9a8", "#2f9e7a"];

function Particles({ kind }: Readonly<{ kind: "snow" | "confetti" | "sparkle" }>) {
  return (
    <span className={`${styles.particles} ${styles[kind]}`} aria-hidden="true">
      {particles.map((p, index) => <i key={index} style={{ left: `${p.x}%`, width: p.s, height: kind === "confetti" ? p.s * 1.6 : p.s, animationDelay: `${p.d}s`, animationDuration: `${p.t}s`, ...(kind === "confetti" ? { background: confettiColors[index % confettiColors.length] } : {}) }} />)}
    </span>
  );
}

const fireworks = [
  { x: 22, y: 12, r: 10, c: "#e0bf8b", c2: "#fff3d6", d: 0, rise: 26 },
  { x: 182, y: 12, r: 11, c: "#6f8fc4", c2: "#c9d9f2", d: .7, rise: 28 },
  { x: 100, y: 10, r: 9, c: "#e2453c", c2: "#f3d9a8", d: 1.4, rise: 24 },
  { x: 222, y: 26, r: 9, c: "#2f9e7a", c2: "#e0bf8b", d: 2.1, rise: 24 },
  { x: 60, y: 16, r: 8, c: "#c9a3e8", c2: "#ffffff", d: 2.8, rise: 22 },
  { x: 146, y: 18, r: 8, c: "#e0bf8b", c2: "#6f8fc4", d: 3.5, rise: 22 },
];

function NewYear() {
  return (
    <svg className={styles.overlay} viewBox="0 0 200 103" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ny-gold" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff3d6" /><stop offset=".45" stopColor="#e0bf8b" /><stop offset="1" stopColor="#9c7a45" /></linearGradient>
      </defs>
      {/* Fireworks around the logo: each rocket rises with a short trail, then bursts; they take turns. */}
      {fireworks.map((fw, index) => (
        <g key={index} transform={`translate(${fw.x} ${fw.y})`}>
          <line className={styles.trail} x1="0" y1={fw.rise} x2="0" y2="0" stroke={fw.c} strokeOpacity=".7" strokeWidth="1.2" strokeLinecap="round" style={{ animationDelay: `${fw.d}s` }} />
          <g className={styles.burst} style={{ animationDelay: `${fw.d}s` }}>
            {Array.from({ length: 12 }, (_, ray) => <line key={ray} x1="0" y1={fw.r * .3} x2="0" y2={fw.r} stroke={ray % 2 ? fw.c2 : fw.c} strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${ray * 30})`} />)}
            {Array.from({ length: 6 }, (_, dot) => <circle key={dot} r=".9" cx={Math.cos(dot * Math.PI / 3 + .5) * fw.r * 1.25} cy={Math.sin(dot * Math.PI / 3 + .5) * fw.r * 1.25} fill="#fff3d6" />)}
            <circle r="1.8" fill="#ffffff" />
          </g>
        </g>
      ))}
      {/* Golden 2027 beside the logo. */}
      <g className={styles.year} transform="translate(206 66) rotate(-6)">
        <text x="0" y="0" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="30" fontStyle="italic" fill="url(#ny-gold)" stroke="#7a5c2e" strokeWidth=".6">2027</text>
        <text x="0" y="14" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="7" fontWeight="800" letterSpacing="2" fill="#3b598d">FELIZ AÑO</text>
      </g>
    </svg>
  );
}

// Reyes: three crowns resting on the logo, drawn in the same cartoon style as the Christmas Santa
// (bold dark outline, flat gold with a highlight and a shadow band), plus the guiding star.
const crowns = [{ x: 60, y: 13, r: -14, gem: "#e2453c" }, { x: 100, y: 10, r: 0, gem: "#2f9e7a" }, { x: 140, y: 12, r: 12, gem: "#3b598d" }];

function Reyes() {
  const ink = { stroke: "#1d2330", strokeWidth: 1.3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <svg className={styles.overlay} viewBox="0 0 200 103" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ry-gold" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffe08a" /><stop offset=".55" stopColor="#f2b934" /><stop offset="1" stopColor="#d48d1c" /></linearGradient>
        <radialGradient id="ry-glow"><stop stopColor="#fff3d6" stopOpacity=".9" /><stop offset="1" stopColor="#fff3d6" stopOpacity="0" /></radialGradient>
        <radialGradient id="ry-gem" cx="35%" cy="30%" r="70%"><stop stopColor="#ffffff" stopOpacity=".85" /><stop offset=".35" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
      </defs>
      {crowns.map((crown, index) => (
        <g key={index} className={styles.crown} transform={`translate(${crown.x} ${crown.y}) rotate(${crown.r})`} style={{ animationDelay: `${index * .2}s` }}>
          {/* crown body with points */}
          <path d="M-11 6 L-13.5 -8 L-6 -2 L0 -12 L6 -2 L13.5 -8 L11 6 Z" fill="url(#ry-gold)" {...ink} />
          {/* highlight on the left, shadow on the right (cartoon shading) */}
          <path d="M-10 4 L-11.5 -5 L-7 -1.5 Z" fill="#fff6cf" fillOpacity=".8" />
          <path d="M6 -2 L13.5 -8 L11 6 L7 6 Z" fill="#b9741a" fillOpacity=".35" />
          {/* band */}
          <rect x="-12" y="5" width="24" height="5" rx="1.8" fill="url(#ry-gold)" {...ink} />
          <path d="M-10 7.5 H10" stroke="#b9741a" strokeOpacity=".45" strokeWidth="1" />
          {/* gems */}
          <circle cx="0" cy="1" r="2.6" fill={crown.gem} {...ink} strokeWidth="1" />
          <circle cx="0" cy="1" r="2.6" fill="url(#ry-gem)" />
          <circle cx="-6.5" cy="7.5" r="1.2" fill="#e2453c" stroke="#1d2330" strokeWidth=".6" />
          <circle cx="6.5" cy="7.5" r="1.2" fill="#3b598d" stroke="#1d2330" strokeWidth=".6" />
          {/* pearls on the points */}
          <circle cx="-13.5" cy="-9" r="1.7" fill="#fffaf0" stroke="#1d2330" strokeWidth=".8" />
          <circle cx="0" cy="-13" r="1.9" fill="#fffaf0" stroke="#1d2330" strokeWidth=".8" />
          <circle cx="13.5" cy="-9" r="1.7" fill="#fffaf0" stroke="#1d2330" strokeWidth=".8" />
        </g>
      ))}
      {/* The guiding star, same outline style. */}
      <g className={styles.star} transform="translate(212 14)">
        <circle r="16" fill="url(#ry-glow)" />
        <path d="M0 -11 L2.6 -2.6 L11 0 L2.6 2.6 L0 11 L-2.6 2.6 L-11 0 L-2.6 -2.6 Z" fill="url(#ry-gold)" {...ink} strokeWidth="1" />
        <path d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2 Z" fill="#ffffff" transform="rotate(45)" />
        <path d="M-2 10 Q-10 26 -22 40" stroke="#e0bf8b" strokeOpacity=".55" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function SeasonalLogo({ children }: Readonly<{ children: ReactNode }>) {
  const season = useSeason();
  return (
    <span className={styles.wrap} data-season={season ?? undefined}>
      {children}
      {season === "navidad" && <>
        <Particles kind="snow" />
        <span className={styles.santa} aria-hidden="true">
          <Image src={santaImage.src} alt="" width={santaImage.width} height={santaImage.height} sizes="60px" />
        </span>
      </>}
      {season === "anio-nuevo" && <><Particles kind="confetti" /><NewYear /></>}
      {season === "reyes" && <><Particles kind="sparkle" /><Reyes /></>}
    </span>
  );
}

// Free-license attribution required by Vecteezy, shown only while Santa is visible.
export function SeasonalCredit({ className }: Readonly<{ className?: string }>) {
  const season = useSeason();
  if (season !== "navidad") return null;
  return <span className={className}>Ilustración de San Nicolás: <a href="https://www.vecteezy.com" rel="noopener">Vecteezy.com</a></span>;
}
