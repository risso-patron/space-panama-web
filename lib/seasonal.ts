// Seasonal decoration for the Space logo (owner and Dario, 2026-12-01). Each season turns itself on and off by
// the visitor's date. NEXT_PUBLIC_SEASONAL_LOGO overrides it in Vercel: "off" hides it, or a season id
// ("navidad", "anio-nuevo", "reyes") forces that one for a preview. To remove it for good, delete <SeasonalLogo>.
export type Season = "navidad" | "anio-nuevo" | "reyes";

// month/day ranges, inclusive. Navidad 1–30 Dec · Año Nuevo 31 Dec–2 Jan · Reyes 3–6 Jan.
export const seasons: readonly { id: Season; from: [number, number]; to: [number, number] }[] = [
  { id: "navidad", from: [12, 1], to: [12, 30] },
  { id: "anio-nuevo", from: [12, 31], to: [1, 2] },
  { id: "reyes", from: [1, 3], to: [1, 6] },
];

const key = (month: number, day: number) => month * 100 + day;

export function seasonFor(date: Date, override = process.env.NEXT_PUBLIC_SEASONAL_LOGO): Season | null {
  if (override === "off") return null;
  if (override && seasons.some(season => season.id === override)) return override as Season;
  const today = key(date.getMonth() + 1, date.getDate());
  for (const season of seasons) {
    const from = key(...season.from), to = key(...season.to);
    const inRange = from <= to ? today >= from && today <= to : today >= from || today <= to;
    if (inRange) return season.id;
  }
  return null;
}

// Kept for compatibility with earlier checks.
export const isChristmasSeason = (date: Date, override?: string) => seasonFor(date, override) === "navidad";
