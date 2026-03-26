import { atom } from 'jotai'
import { atomWithLocation } from 'jotai-location'

const locationAtom = atomWithLocation()

export function searchParamAtom(name: string, defaultValue: string) {
  return atom(
    (get) => get(locationAtom).searchParams?.get(name) || defaultValue,
    (get, set, value: string) => set(locationAtom, loc => ({
      ...loc,
      searchParams: updateQuery(get(locationAtom).searchParams, { [name]: value })
    }))
  )
}

function updateQuery(search: URLSearchParams | undefined, changes: Record<string, string>) {
  const p = new URLSearchParams(search)
  for (const [key, value] of Object.entries(changes)) {
    p.set(key, value)
  }
  return p
}