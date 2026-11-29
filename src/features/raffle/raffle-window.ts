// The publication and lifecycle rules still determine which releases are visible.
export function getRaffleWindowPhase(opensAt: string | null, closesAt: string | null, now: number) {
  const opens = opensAt ? Date.parse(opensAt) : NaN;
  const closes = closesAt ? Date.parse(closesAt) : NaN;
  if (!Number.isFinite(opens) || !Number.isFinite(closes) || !Number.isFinite(now) || closes <= opens) {
    return "invalid";
  }
  if (now < opens) return "before";
  return now < closes ? "during" : "after";
}
