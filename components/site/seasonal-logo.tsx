"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { isChristmasSeason } from "@/lib/seasonal";
import styles from "./seasonal-logo.module.css";

// Christmas decoration for the Space logo (owner, 2026-12-01): Santa Claus standing against the logo and snow
// falling around it. Decorative only (aria-hidden); decided in the visitor's browser so a static build never
// freezes it. Santa illustration: Vecteezy.com (free license, attribution shown in the footer while active).
export const santaImage = { src: "/assets/seasonal/santa.webp", width: 239, height: 420 } as const;

function useChristmasSeason() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    // The visitor's date is only known after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(isChristmasSeason(new Date()));
  }, []);
  return active;
}

const flakes = [
  { x: 6, s: 7, d: 0, t: 7.5 }, { x: 18, s: 5, d: 2.4, t: 9 }, { x: 31, s: 6, d: 4.8, t: 8 },
  { x: 44, s: 4, d: 1.2, t: 10 }, { x: 57, s: 6, d: 3.6, t: 8.5 }, { x: 69, s: 5, d: .6, t: 9.5 },
  { x: 82, s: 7, d: 5.4, t: 7.8 }, { x: 94, s: 4, d: 3, t: 10.5 },
];

export function SeasonalLogo({ children }: Readonly<{ children: ReactNode }>) {
  const active = useChristmasSeason();
  return (
    <span className={styles.wrap} data-season={active ? "navidad" : undefined}>
      {children}
      {active && <>
        <span className={styles.snow} aria-hidden="true">
          {flakes.map((flake, index) => <i key={index} style={{ left: `${flake.x}%`, width: flake.s, height: flake.s, animationDelay: `${flake.d}s`, animationDuration: `${flake.t}s` }} />)}
        </span>
        <span className={styles.santa} aria-hidden="true">
          <Image src={santaImage.src} alt="" width={santaImage.width} height={santaImage.height} sizes="60px" />
        </span>
      </>}
    </span>
  );
}

// Free-license attribution required by Vecteezy, shown only while the decoration is visible.
export function SeasonalCredit({ className }: Readonly<{ className?: string }>) {
  const active = useChristmasSeason();
  if (!active) return null;
  return <span className={className}>Ilustración de San Nicolás: <a href="https://www.vecteezy.com" rel="noopener">Vecteezy.com</a></span>;
}
