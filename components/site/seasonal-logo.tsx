"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { seasonFor, type Season } from "@/lib/seasonal";
import styles from "./seasonal-logo.module.css";

// Seasonal decoration for the Space logo (owner and Dario, 2026-12-01):
// · Navidad: Santa Claus standing against the logo, snow falling.
// · Año Nuevo 2027: golden "2027" beside the logo, small fireworks and confetti.
// · Reyes: the three Wise Men standing beside the logo (same cartoon style as Santa), the guiding star, sparkles.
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

// One cartoon king in the same style as the Christmas Santa: bold dark outline, flat colours with soft shading.
// Drawn in a 60 × 100 box, feet on y = 98.
type King = { robe: string; robeDark: string; cape: string; skin: string; skinShade: string; beard: string; beardLong: boolean; gem: string; gift: "box" | "jar" | "chalice" };

function KingFigure({ king }: Readonly<{ king: King }>) {
  const ink = { stroke: "#1d2330", strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <g>
      {/* shoes */}
      <ellipse cx="22" cy="96" rx="7" ry="3.5" fill="#3a2a22" {...ink} />
      <ellipse cx="38" cy="96" rx="7" ry="3.5" fill="#3a2a22" {...ink} />
      {/* cape behind */}
      <path d="M14 46 Q6 74 8 94 L52 94 Q54 74 46 46 Z" fill={king.cape} {...ink} />
      {/* robe */}
      <path d="M18 44 Q14 70 13 94 L47 94 Q46 70 42 44 Q30 40 18 44 Z" fill={king.robe} {...ink} />
      <path d="M30 44 L30 94" stroke={king.robeDark} strokeWidth="3" />
      <path d="M13 88 L47 88" stroke="#e0bf8b" strokeWidth="3" />
      <path d="M20 66 L40 66" stroke="#e0bf8b" strokeWidth="2.6" />
      <circle cx="30" cy="66" r="2.2" fill={king.gem} stroke="#1d2330" strokeWidth=".8" />
      {/* arms holding the gift */}
      <path d="M19 50 Q12 60 22 62" fill="none" stroke={king.robe} strokeWidth="7" strokeLinecap="round" />
      <path d="M41 50 Q48 60 38 62" fill="none" stroke={king.robe} strokeWidth="7" strokeLinecap="round" />
      <path d="M19 50 Q12 60 22 62 M41 50 Q48 60 38 62" fill="none" stroke="#1d2330" strokeWidth="1.2" strokeOpacity=".35" />
      {king.gift === "box" && <g><rect x="22" y="53" width="16" height="12" rx="1.5" fill="#e0bf8b" {...ink} /><path d="M30 53 V65 M22 58 H38" stroke="#e2453c" strokeWidth="2" /></g>}
      {king.gift === "jar" && <g><path d="M24 64 Q22 56 26 54 L34 54 Q38 56 36 64 Z" fill="#c98b3a" {...ink} /><rect x="25" y="50" width="10" height="4" rx="1.5" fill="#e0bf8b" {...ink} /></g>}
      {king.gift === "chalice" && <g><path d="M23 52 Q30 60 37 52 Z" fill="#e0bf8b" {...ink} /><path d="M30 57 V63 M25 64 H35" {...ink} fill="none" /></g>}
      <circle cx="22" cy="62" r="3.4" fill={king.skin} {...ink} strokeWidth="1.4" />
      <circle cx="38" cy="62" r="3.4" fill={king.skin} {...ink} strokeWidth="1.4" />
      {/* head */}
      <circle cx="30" cy="30" r="11.5" fill={king.skin} {...ink} />
      <path d="M21 34 Q30 42 39 34" fill={king.skinShade} fillOpacity=".35" />
      {/* beard */}
      {king.beardLong
        ? <path d="M19 31 Q20 52 30 55 Q40 52 41 31 Q36 38 30 38 Q24 38 19 31 Z" fill={king.beard} {...ink} />
        : <path d="M20 32 Q21 44 30 46 Q39 44 40 32 Q36 37 30 37 Q24 37 20 32 Z" fill={king.beard} {...ink} />}
      <path d="M25 35 Q27.5 33 30 35 Q32.5 33 35 35" fill="none" stroke={king.beardLong ? "#c9cfd8" : king.beard} strokeWidth="2.6" strokeLinecap="round" />
      {/* face */}
      <circle cx="26" cy="28" r="1.3" fill="#1d2330" /><circle cx="34" cy="28" r="1.3" fill="#1d2330" />
      <circle cx="23.5" cy="31.5" r="2" fill="#ef9a8c" fillOpacity=".55" /><circle cx="36.5" cy="31.5" r="2" fill="#ef9a8c" fillOpacity=".55" />
      <path d="M28.6 31 Q30 32.5 31.4 31" fill="none" stroke="#1d2330" strokeWidth="1" strokeLinecap="round" />
      {/* crown */}
      <path d="M19 22 L17 8 L24 15 L30 5 L36 15 L43 8 L41 22 Z" fill="url(#ry-gold)" {...ink} />
      <rect x="18" y="19" width="24" height="5" rx="1.6" fill="url(#ry-gold)" {...ink} strokeWidth="1.6" />
      <circle cx="30" cy="15" r="2.2" fill={king.gem} stroke="#1d2330" strokeWidth=".8" />
      <circle cx="17" cy="7.5" r="1.6" fill="#fff3d6" stroke="#1d2330" strokeWidth=".8" /><circle cx="30" cy="4.5" r="1.8" fill="#fff3d6" stroke="#1d2330" strokeWidth=".8" /><circle cx="43" cy="7.5" r="1.6" fill="#fff3d6" stroke="#1d2330" strokeWidth=".8" />
    </g>
  );
}

// Melchor, Gaspar and Baltasar, each with gold, frankincense and myrrh.
const kings: { king: King; x: number }[] = [
  { x: 0, king: { robe: "#3b598d", robeDark: "#29436f", cape: "#e2453c", skin: "#f6d3b8", skinShade: "#d9a283", beard: "#f5f7fb", beardLong: true, gem: "#e2453c", gift: "box" } },
  { x: 44, king: { robe: "#2f9e7a", robeDark: "#21705a", cape: "#e0bf8b", skin: "#e9b88f", skinShade: "#c48a62", beard: "#8a5a34", beardLong: false, gem: "#3b598d", gift: "jar" } },
  { x: 88, king: { robe: "#7b4fa8", robeDark: "#5a3880", cape: "#3b598d", skin: "#7a4a2c", skinShade: "#4e2d1a", beard: "#1d2330", beardLong: false, gem: "#2f9e7a", gift: "chalice" } },
];

function Reyes() {
  return (
    <>
      <svg className={styles.kings} viewBox="-2 -2 154 104" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="ry-gold" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff3d6" /><stop offset=".5" stopColor="#e0bf8b" /><stop offset="1" stopColor="#a8823f" /></linearGradient>
        </defs>
        <ellipse cx="75" cy="98" rx="70" ry="3.5" fill="#17233b" fillOpacity=".16" />
        {kings.map((item, index) => <g key={index} className={styles.king} transform={`translate(${item.x} ${index === 1 ? -4 : 0})`} style={{ animationDelay: `${index * .15}s` }}><KingFigure king={item.king} /></g>)}
      </svg>
      <svg className={styles.overlay} viewBox="0 0 200 103" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="ry-glow"><stop stopColor="#fff3d6" stopOpacity=".9" /><stop offset="1" stopColor="#fff3d6" stopOpacity="0" /></radialGradient>
          <linearGradient id="ry-star" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff3d6" /><stop offset=".5" stopColor="#e0bf8b" /><stop offset="1" stopColor="#a8823f" /></linearGradient>
        </defs>
        {/* The guiding star, above the kings. */}
        <g className={styles.star} transform="translate(176 6)">
          <circle r="14" fill="url(#ry-glow)" />
          <path d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z" fill="url(#ry-star)" stroke="#a8823f" strokeWidth=".5" />
          <path d="M0 -4.5 L1.1 -1.1 L4.5 0 L1.1 1.1 L0 4.5 L-1.1 1.1 L-4.5 0 L-1.1 -1.1 Z" fill="#ffffff" transform="rotate(45)" />
        </g>
      </svg>
    </>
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
