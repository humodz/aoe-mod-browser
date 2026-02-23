import { atomWithReducer } from 'jotai/utils'

export const ellipsis = '…'

export function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items))
}

export function getFormData(form: HTMLFormElement) {
  const fd = new FormData(form)
  return Object.fromEntries(fd.entries())
}

export function excludeItem<T>(haystack: T[], needle: T) {
  return haystack.filter(it => it !== needle)
}

export function wrapAsync<Args extends unknown[], R>(fn: (...args: Args) => R): (...args: Args) => Promise<R> {
  return async (...args) => fn(...args)
}

export function atomWithCompare<Value>(
  initialValue: Value,
  areEqual: (prev: Value, next: Value) => boolean,
) {
  return atomWithReducer(initialValue, (prev: Value, next: Value) => {
    if (areEqual(prev, next)) {
      return prev
    }

    return next
  })
}

const kb = 1000
const mb = kb * kb
const gb = kb * mb

export function formatBytes(bytes: number) {
  if (bytes >= gb) {
    return (bytes / gb).toFixed(2) + ' GB'
  } else if (bytes >= mb) {
    return (bytes / mb).toFixed(2) + ' MB'
  } else if (bytes >= kb) {
    return (bytes / kb).toFixed(2) + ' KB'
  }

  return String(bytes) + ' B'
}

export function formatDate(dateString: string) {
  return dateString.split('T')[0]
}