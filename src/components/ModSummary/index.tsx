import { useMemo } from 'react'
import type { ModInfo } from '../../api'
import DOMPurify from 'dompurify'

import styles from './styles.module.css'
import { TagIcon } from '../TagIcon'
import { ellipsis, formatBytes, formatDate } from '../../utils/utils'
import { useAtomValue, useSetAtom } from 'jotai'
import { filtersAtom } from '../../state/filters'
import { modAuthorsAtom } from '../../state/mods'
import { subscribersIcon } from '../../assets'

interface ModSummaryProps {
  mod: ModInfo
}


const fallbackThumbnail = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='90' viewBox='0 0 160 90'><rect width='100%' height='100%' fill='black'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial,Helvetica,sans-serif' font-size='48' fill='white'>?</text></svg>"

export function ModSummary(props: ModSummaryProps) {
  const modAuthors = useAtomValue(modAuthorsAtom)
  const setFilters = useSetAtom(filtersAtom)
  const href = `https://www.ageofempires.com/mods/details/${props.mod.modId}/`

  const description = useSanitizedHtml(props.mod.description)

  const setAuthor = () => {
    const name = props.mod.creatorName
    const avatar = props.mod.creatorAvatarUrl
    const author = modAuthors.find(it => it.name === name && it.img === avatar)

    if (!author) {
      return
    }

    setFilters(f => ({ ...f, author, authorText: author.name }))
  }

  return (
    <article className={styles.container}>
      <img src={props.mod.thumbnail} className={styles.thumbnail} onError={(e) => e.currentTarget.src = fallbackThumbnail}/>
      <div className={styles.info}>
        <a href={href} target='_blank'>{props.mod.modName}</a>
        <div>
          by <a href='#' onClick={e => { e.preventDefault(); setAuthor(); }}>
            <img className={styles.authorImg} src={props.mod.creatorAvatarUrl}/> {props.mod.creatorName}
          </a>
          &nbsp;
          &nbsp;
          {props.mod.modTags.map(tag => (<TagIcon key={tag} tag={tag} />))}
        </div>
        <div>
          <img src={subscribersIcon} style={{ width: '1rem', height: '1rem' }}/> {props.mod.downloads} &nbsp;
          {formatDate(props.mod.lastUpdate)} &nbsp;
          {formatBytes(props.mod.modFileSize)}
        </div>
        <Description description={description}/>
      </div>
    </article>
  )
}

const SUMMARY_MAX_LENGTH = 80;
interface DescriptionProps {
  description: { text: string, html: string }
}

function Description(props: DescriptionProps) {
  if (props.description.text.length <= SUMMARY_MAX_LENGTH) {
    return <span dangerouslySetInnerHTML={{ __html: props.description.html }}></span>
  }

  return <details>
    <summary>
      <span className={styles.summary}>{shortDescription(props.description.text, SUMMARY_MAX_LENGTH)}</span>
      <span className={styles.details} dangerouslySetInnerHTML={{ __html: props.description.html }} />
    </summary>
  </details>
}


function shortDescription(description: string, maxLength: number) {
  if (description.length <= maxLength) {
    return description
  }

  return description.slice(0, maxLength) + ellipsis
}

function useSanitizedHtml(rawHtml: string) {
  return useMemo(() => {
    // 1. Sanitize
    const html = DOMPurify.sanitize(rawHtml, {
      ALLOWED_TAGS: [
        "b", "strong", "i", "em",
        "ul", "ol", "li",
        "p", "br", "a"
      ],
      ALLOWED_ATTR: ["href"],
    });

    // 2. Extract text safely
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    const text = tmp.textContent || "";

    return { html, text };
  }, [rawHtml]);
}