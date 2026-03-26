import { atom } from 'jotai'
import { atomWithQuery } from 'jotai-tanstack-query'
import {
  computeAuthorId,
  fetchQuery,
  getAuthor,
  getModsUrl,
  type Author,
  type ModInfo,
} from '../api'
import { unique } from '../utils/utils'
import { sort } from 'fast-sort'
import { searchParamAtom } from './location'


export const gameAtom = searchParamAtom('game', 'aoe2de')

export const modsQueryAtom = atomWithQuery((get) => ({
  queryKey: ['mods', get(gameAtom)],
  queryFn: () => fetchQuery<ModInfo[]>(getModsUrl(get(gameAtom))),
  retry: false,
}))

export const modsAtom = atom((get) => {
  const mods = get(modsQueryAtom).data ?? []

  for (const mod of mods) {
    mod.modTags = unique(
      mod.modTags.map(it => it === 'Scenario' ? 'Scenarios' : it)
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).mods = mods

  return mods
})

export const modTagsAtom = atom((get) => {
  return unique(get(modsAtom).flatMap((it) => it.modTags)).sort()
})

export const modAuthorsAtom = atom((get) => {
  const authorsById = new Map<string, Author>()

  for (const mod of get(modsAtom)) {
    authorsById.set(computeAuthorId(mod), getAuthor(mod))
  }

  const deduped = Array.from(authorsById.values())

  const sorted = sort(deduped).asc([
    a => a.name
  ])

  return sorted
})
