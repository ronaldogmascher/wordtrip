/** Study time: minutes in the first hour (33 min), hours and minutes up to a day (2h05min), then hours only (73 horas). */
export function studyTime(minutes: number): string {
  const m = Math.round(minutes)
  if (m < 60) return `${m} min`
  if (m < 24 * 60) return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}min`
  return `${Math.floor(m / 60)} horas`
}
