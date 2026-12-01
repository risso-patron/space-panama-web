// Seasonal decoration for the Space logo (owner, 2026-12-01: Christmas hat + snow, removable).
// It turns itself on and off by date; to switch it off early, set NEXT_PUBLIC_SEASONAL_LOGO=off in Vercel
// (or "on" to preview it outside the season) and redeploy. To remove it for good, delete <SeasonalLogo>.
export const christmasSeason = { from: { month: 12, day: 1 }, to: { month: 1, day: 6 } } as const;

export function isChristmasSeason(date: Date, override = process.env.NEXT_PUBLIC_SEASONAL_LOGO) {
  if (override === "off") return false;
  if (override === "on") return true;
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const { from, to } = christmasSeason;
  return (month === from.month && day >= from.day) || (month === to.month && day <= to.day);
}
