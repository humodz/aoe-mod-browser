import { tagIcons } from '../../assets'
import styles from './styles.module.css'

interface TagIconProps {
  tag: string
}

export function TagIcon(props: TagIconProps) {
  return <img
    className={styles.tag}
    alt={props.tag}
    title={props.tag}
    src={tagIcons[props.tag]}
  />
}