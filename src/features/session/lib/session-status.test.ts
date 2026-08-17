import { describe, expect, it } from 'vitest'
import { getSessionStatus } from './session-status'
const utc = (value: string) => new Date(value)
describe('getSessionStatus', () => {
  it('identifies the AM session', () => expect(getSessionStatus(utc('2025-01-15T15:00:00Z')).state).toBe('open'))
  it('identifies pre-open', () => expect(getSessionStatus(utc('2025-01-15T14:00:00Z')).state).toBe('preopen'))
  it('identifies the period after AM and before regular close as closed', () => expect(getSessionStatus(utc('2025-01-15T18:00:00Z')).state).toBe('closed'))
  it('identifies weekends as closed', () => expect(getSessionStatus(utc('2025-01-18T16:00:00Z')).state).toBe('closed'))
  it('uses DST-correct Tyumen session times', () => { const winter = getSessionStatus(utc('2025-01-15T15:00:00Z')); const summer = getSessionStatus(utc('2025-07-15T13:30:00Z')); expect(winter.tyumenAmOpenLabel).toBe('19:30'); expect(summer.tyumenAmOpenLabel).toBe('18:30'); expect(winter.tyumenAmOpenLabel).not.toBe(summer.tyumenAmOpenLabel) })
})
