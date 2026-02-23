import { atom } from 'jotai'
import { focusAtom } from 'jotai-optics'
import { filtersAtom } from './filters'

export const filtersNameAtom = focusAtom(filtersAtom, (op) => op.prop('name'))

export const filtersDescriptionAtom = focusAtom(filtersAtom, (op) =>
  op.prop('description'),
)

export const filtersSubscribersAtom = focusAtom(filtersAtom, (op) =>
  op.prop('subscribers'),
)

export const filtersSortAtom = focusAtom(filtersAtom, (op) => op.prop('sort'))

export const includedTagsAtom = focusAtom(filtersAtom, (op) =>
  op.prop('tags').prop('include'),
)
export const excludedTagsAtom = focusAtom(filtersAtom, (op) =>
  op.prop('tags').prop('exclude'),
)

export const includedTagsSelectionAtom = atom<string[], [string[]], void>(
  (get) => get(filtersAtom).tags.include,
  (get, set, tags) => {
    set(includedTagsAtom, tags)

    const excluded = get(excludedTagsAtom)
    set(
      excludedTagsAtom,
      excluded.filter((it) => !tags.includes(it)),
    )
  },
)

export const excludedTagsSelectionAtom = atom<string[], [string[]], void>(
  (get) => get(filtersAtom).tags.exclude,
  (get, set, tags) => {
    set(excludedTagsAtom, tags)

    const included = get(includedTagsAtom)
    set(
      includedTagsAtom,
      included.filter((it) => !tags.includes(it)),
    )
  },
)