import { atom } from 'jotai';
import type { Filters } from '../filter';

export const initialFilters = (): Filters => ({
    name: '',
    description: '',
    authorText: '',
    author: null,
    types: [],
    tags: {
        mode: 'every',
        include: [],
        exclude: [],
    },
    subscribers: 0,
    sort: 'popular'
})

export const filtersAtom = atom<Filters>(initialFilters())

export const resetFiltersAtom = atom(
    null,
    (_get, set) => set(filtersAtom, initialFilters())
)

