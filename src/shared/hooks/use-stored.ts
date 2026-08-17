import { useState } from 'react'

export function useStored<T extends string>(
  key: string,
  initial: T | (() => T),
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key) as T | null
    if (stored) return stored
    return typeof initial === 'function' ? initial() : initial
  })

  const update = (next: T) => {
    localStorage.setItem(key, next)
    setValue(next)
  }

  return [value, update]
}
