import { useAtom, type WritableAtom } from 'jotai'
import { TagIcon } from '../../TagIcon'
import styles from './styles.module.css'
import { ellipsis, excludeItem } from '../../../utils/utils'

export interface TagSelectProps {
  allTags: string[]
  selectionAtom: WritableAtom<string[], [string[]], void>
}

export function TagSelect(props: TagSelectProps) {
  const allTags = props.allTags
  const [tags, setTags] = useAtom(props.selectionAtom)

  const onChange = (tag: string, checked: boolean) => {
    setTags(checked ? [...tags, tag] : excludeItem(tags, tag))
  }

  return <>
    <details className="dropdown">
      <summary>
        {tags.slice(0, 10).map(tag => <TagIcon key={tag} tag={tag} />)}
        {tags.length > 10 ? `${ellipsis} +${tags.length - 10}` : ''}
      </summary>
      <ul className={styles.dropdown}>
        {allTags.map(tag => {
          return <li key={tag}>
            <label>
              <input
                type="checkbox"
                name={tag}
                checked={tags.includes(tag)}
                onChange={e => onChange(tag, e.target.checked)}
              />
              <TagIcon tag={tag} /> {tag}
            </label>
          </li>
        })}
      </ul>
    </details>
  </>
}
