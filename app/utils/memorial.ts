/**
 * The Lekki memorial shows from midnight on 20 October (Lagos time, UTC+1, no daylight saving)
 * until noon on 21 October, so readers in every time zone see it through their 20 October.
 * It comes back on its own each year.
 */
const LAGOS_OFFSET_MS = 60 * 60 * 1000

export function isMemorialTime(now: Date = new Date()): boolean {
  const lagos = new Date(now.getTime() + LAGOS_OFFSET_MS)
  const month = lagos.getUTCMonth()
  const day = lagos.getUTCDate()
  const hour = lagos.getUTCHours()
  return month === 9 && (day === 20 || (day === 21 && hour < 12))
}

/** Years since the shooting on 20 October 2020, written out for the copy. */
export function yearsSinceLekki(now: Date = new Date()): string {
  const words = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']
  const years = new Date(now.getTime() + LAGOS_OFFSET_MS).getUTCFullYear() - 2020
  return words[years] ?? String(years)
}
