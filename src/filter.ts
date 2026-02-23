import { sort, type ISortByObjectSorter } from 'fast-sort'
import Fuse, { type Expression } from 'fuse.js'
import { computeAuthorId, type Author, type ModInfo } from './api'

export interface Filters {
  name: string
  description: string
  author: Author | null
  authorText: string
  types: string[]
  tags: {
    mode: 'every' | 'some'
    include: string[]
    exclude: string[]
  }
  subscribers: number
  sort: SortMode
}

export const SortMode = {
  NAME: 'name',
  AUTHOR: 'author',
  POPULAR: 'popular',
  SUBSCRIBERS: 'subscribers',
  CREATION_DATE: 'creation-date',
  LAST_UPDATE: 'last-update',
  SIZE: 'size',
} as const

export type SortMode = (typeof SortMode)[keyof typeof SortMode]

export function createFuse(mods: ModInfo[]) {
  return new Fuse(mods, {
    threshold: 0.1,
    keys: ['modName', 'description'],
  })
}

const comparer = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base',
  usage: 'sort',
  ignorePunctuation: true,
}).compare

const sortFns: Record<SortMode, ISortByObjectSorter<ModInfo>> = {
  [SortMode.NAME]: { asc: (mod) => mod.modName.trim(), comparer },
  [SortMode.AUTHOR]: { asc: (mod) => mod.creatorName, comparer },
  [SortMode.POPULAR]: { desc: (mod) => mod.popular },
  [SortMode.SUBSCRIBERS]: { desc: (mod) => mod.downloads },
  [SortMode.CREATION_DATE]: { desc: (mod) => mod.createDate },
  [SortMode.LAST_UPDATE]: { desc: (mod) => mod.lastUpdate },
  [SortMode.SIZE]: { desc: (mod) => mod.modFileSize },
}

export function filterMods(
  fuse: Fuse<ModInfo>,
  mods: ModInfo[],
  filters: Filters,
) {
  console.log('!!! filterMods', JSON.parse(JSON.stringify(filters)))
  const searchedMods = searchUsingFuse(fuse, mods, filters)

  const filteredMods = searchedMods.filter(
    (mod) =>
      (!filters.author || filters.author.id === computeAuthorId(mod)) &&
      filters.subscribers <= mod.downloads &&
      isWanted(mod.modType, filters.types) &&
      filterByIncludedTags(mod.modTags, filters) &&
      filterByExcludedTags(mod.modTags, filters),
  )

  const sortedMods = sort(filteredMods).by([
    sortFns[filters.sort],
    sortFns[SortMode.NAME],
  ])

  return sortedMods
}

function searchUsingFuse(
  fuse: Fuse<ModInfo>,
  mods: ModInfo[],
  filters: Filters,
) {
  const exprs: Expression[] = []

  if (filters.name) {
    exprs.push({ modName: filters.name })
  }

  if (filters.description) {
    exprs.push({ description: filters.description })
  }

  if (exprs.length === 0) {
    return mods
  }

  const result = fuse.search({ $and: exprs })
  return result.map((it) => it.item)
}

function isWanted<T>(value: T, items: T[]) {
  return items.length === 0 || items.includes(value)
}

function filterByIncludedTags(tags: string[], filters: Filters) {
  if (filters.tags.include.length === 0) {
    return true
  } else if (filters.tags.mode === 'every') {
    return filters.tags.include.every((tag) => tags.includes(tag))
  } else {
    return filters.tags.include.some((tag) => tags.includes(tag))
  }
}

function filterByExcludedTags(tags: string[], filters: Filters) {
  return filters.tags.exclude.every((tag) => !tags.includes(tag))
}
