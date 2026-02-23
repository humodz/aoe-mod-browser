import debounce from 'debounce-async'
import { atom } from 'jotai'
import { unwrap } from 'jotai/utils'
import { createFuse, filterMods } from '../filter'
import { wrapAsync } from '../utils/utils'
import { filtersAtom } from './filters'
import { modsAtom } from './mods'

const fuseAtom = atom((get) => createFuse(get(modsAtom)))

const debouncedFilterMods = debounce(wrapAsync(filterMods), 750)

export const filteredModsAtomAux = atom((get) =>
  debouncedFilterMods(get(fuseAtom), get(modsAtom), get(filtersAtom)),
)

export const filteredModsAtom = unwrap(
  filteredModsAtomAux,
  (prev) => prev ?? [],
)
