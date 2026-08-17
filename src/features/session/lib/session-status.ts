export type SessionState = 'open' | 'preopen' | 'closed'
export interface SessionStatus {
  state: SessionState
  now: Date
  nextOpen: Date
  amOpen: Date
  amClose: Date
  regularClose: Date
  secondsRemaining: number
  tyumenAmOpenLabel: string
}
const NEW_YORK = 'America/New_York'
const TYUMEN = 'Asia/Yekaterinburg'
const formatterCache = new Map<string, Intl.DateTimeFormat>()
function formatter(timeZone: string): Intl.DateTimeFormat {
  const existing = formatterCache.get(timeZone)
  if (existing) return existing
  const created = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  })
  formatterCache.set(timeZone, created)
  return created
}
function parts(date: Date, timeZone: string): Record<string, number> {
  return Object.fromEntries(
    formatter(timeZone)
      .formatToParts(date)
      .filter(({ type }) => type !== 'literal')
      .map(({ type, value }) => [type, Number(value)]),
  )
}
function pseudoUtc(date: Date, timeZone: string): number {
  const value = parts(date, timeZone)
  return Date.UTC(value.year, value.month - 1, value.day, value.hour, value.minute, value.second)
}
function zonedTimeToUtc(
  value: { year: number; month: number; day: number; hour: number; minute: number },
  timeZone: string,
): Date {
  const target = Date.UTC(value.year, value.month - 1, value.day, value.hour, value.minute)
  const candidate = new Date(target)
  const offset = pseudoUtc(candidate, timeZone) - target
  return new Date(target - offset)
}
function wallDate(date: Date, timeZone: string) {
  const value = parts(date, timeZone)
  return {
    year: value.year,
    month: value.month,
    day: value.day,
    hour: value.hour,
    minute: value.minute,
    weekday: new Date(Date.UTC(value.year, value.month - 1, value.day)).getUTCDay(),
  }
}
function addDays(date: { year: number; month: number; day: number }, days: number) {
  const next = new Date(Date.UTC(date.year, date.month - 1, date.day + days))
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1, day: next.getUTCDate() }
}
function nextWeekday(date: { year: number; month: number; day: number; weekday: number }) {
  const days = date.weekday === 0 ? 1 : date.weekday === 6 ? 2 : date.weekday === 5 ? 3 : 1
  return addDays(date, days)
}
function makeSessionDate(
  day: { year: number; month: number; day: number },
  hour: number,
  minute: number,
): Date {
  return zonedTimeToUtc({ ...day, hour, minute }, NEW_YORK)
}
export function getSessionStatus(now: Date): SessionStatus {
  const ny = wallDate(now, NEW_YORK)
  const today = { year: ny.year, month: ny.month, day: ny.day }
  const isWeekday = ny.weekday >= 1 && ny.weekday <= 5
  const amOpen = makeSessionDate(today, 9, 30)
  const amClose = makeSessionDate(today, 12, 0)
  const regularClose = makeSessionDate(today, 16, 0)
  const nextOpenDay =
    now < amOpen && isWeekday ? today : nextWeekday({ ...ny, weekday: ny.weekday })
  const nextOpen = makeSessionDate(nextOpenDay, 9, 30)
  const state: SessionState =
    isWeekday && now >= amOpen && now < amClose
      ? 'open'
      : now < amOpen && isWeekday
        ? 'preopen'
        : 'closed'
  const secondsRemaining = Math.max(
    0,
    Math.ceil(((state === 'open' ? amClose : nextOpen).getTime() - now.getTime()) / 1000),
  )
  const tyumenOpen = parts(amOpen, TYUMEN)
  const tyumenAmOpenLabel = `${String(tyumenOpen.hour).padStart(2, '0')}:${String(tyumenOpen.minute).padStart(2, '0')}`
  return {
    state,
    now,
    nextOpen,
    amOpen,
    amClose,
    regularClose,
    secondsRemaining,
    tyumenAmOpenLabel,
  }
}
