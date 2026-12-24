/**
 * The entities to offer: the key's own first, then other approved ones, ten at most. Nuvion lists the newest first,
 * so the key's own entity can be far down the list or past the first page.
 */
export function pickable<T extends { id: string; status: string }>(own: T | undefined, listed: T[]): T[] {
  return [...(own ? [own] : []), ...listed.filter((e) => e.id !== own?.id)].filter((e) => e.status === "approved").slice(0, 10);
}
