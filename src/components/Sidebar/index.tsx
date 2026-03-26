import { useAtom, useAtomValue, useSetAtom, type PrimitiveAtom } from 'jotai'
import { resetFiltersAtom } from '../../state/filters'
import { modTagsAtom } from '../../state/mods'
import {
  excludedTagsSelectionAtom,
  filtersDescriptionAtom,
  filtersNameAtom,
  filtersSortAtom,
  filtersSubscribersAtom,
  includedTagsSelectionAtom,
} from '../../state/sidebar'
import { AuthorInput } from './AuthorInput'
import { SimpleInput } from './SimpleInput'
import styles from './styles.module.css'
import { TagSelect } from './TagSelect'
import { SortMode } from '../../filter'
import { GameSelect } from '../GameSelect'

export function Sidebar() {
  const resetFilters = useSetAtom(resetFiltersAtom)
  const modTags = useAtomValue(modTagsAtom)

  return (
    <aside className={styles.sidebar}>
      Age Mods
      <GameSelect />
      <hr />
      <form>
        <fieldset>
          <button type="button" onClick={resetFilters}>
            Clear
          </button>
        </fieldset>
        <fieldset>
          <label>
            Sort by
            <SimpleSelect name={'sort'} options={sortModes} atom={filtersSortAtom}/>
          </label>
        </fieldset>
        <fieldset>
          <label>
            Name
            <SimpleInput name={'name'} atom={filtersNameAtom} />
          </label>
        </fieldset>
        <fieldset>
          <label>
            Description
            <SimpleInput name={'description'} atom={filtersDescriptionAtom} />
          </label>
        </fieldset>
        <fieldset>
          <AuthorInput />
        </fieldset>
        <fieldset>
          Tags
          <TagSelect
            allTags={modTags}
            selectionAtom={includedTagsSelectionAtom}
          />
        </fieldset>
        <fieldset>
          Excluded Tags
          <TagSelect
            allTags={modTags}
            selectionAtom={excludedTagsSelectionAtom}
          />
        </fieldset>
        <fieldset>
          <label>
            Subscribers
            <SimpleInput
              name={'subscribers'}
              atom={filtersSubscribersAtom}
              transform={(e) =>
                Number((e.target.value = e.target.value.replace(/[^\d]+/g, '')))
              }
            />
          </label>
        </fieldset>
      </form>
    </aside>
  )
}

const sortModes: Array<{ label: string, value: SortMode }> = [
  { label: 'Popular', value: SortMode.POPULAR },
  { label: 'Subscribers', value: SortMode.SUBSCRIBERS },
  { label: 'Name', value: SortMode.NAME },
  { label: 'Author', value: SortMode.AUTHOR },
  { label: 'Creation Date', value: SortMode.CREATION_DATE },
  { label: 'Last Update', value: SortMode.LAST_UPDATE },
  { label: 'Size', value: SortMode.SIZE },
]

interface SimpleSelectProps<T> {
  name: string
  options: { label: string; value: T }[]
  atom: PrimitiveAtom<T>
}

function SimpleSelect<T>(props: SimpleSelectProps<T>) {
  const [value, setValue] = useAtom(props.atom)

  return (
    <select name={props.name} onChange={e => setValue(props.options[Number(e.target.value)].value)}>
      {props.options.map((it, i) => (
        <option selected={it.value === value} value={i} key={i}>
          {it.label}
        </option>
      ))}
    </select>
  )
}
