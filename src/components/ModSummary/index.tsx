import { useMemo } from 'react'
import type { ModInfo } from '../../api'
import DOMPurify from 'dompurify'

import styles from './styles.module.css'
import { TagIcon } from '../TagIcon'
import { ellipsis, formatBytes, formatDate } from '../../utils/utils'

interface ModSummaryProps {
  mod: ModInfo
}


const fallbackThumbnail = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='90' viewBox='0 0 160 90'><rect width='100%' height='100%' fill='black'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial,Helvetica,sans-serif' font-size='48' fill='white'>?</text></svg>"

export function ModSummary(props: ModSummaryProps) {
  const href = `https://www.ageofempires.com/mods/details/${props.mod.modId}/`

  const description = useSanitizedHtml(props.mod.description)

  return (
    <article className={styles.container}>
      <img src={props.mod.thumbnail} className={styles.thumbnail} onError={(e) => e.currentTarget.src = fallbackThumbnail}/>
      <div className={styles.info}>
        <a href={href} target='_blank'>{props.mod.modName}</a>
        <div>
          by <img className={styles.authorImg} src={props.mod.creatorAvatarUrl}/> {props.mod.creatorName}
          &nbsp;
          &nbsp;
          {props.mod.modTags.map(tag => (<TagIcon key={tag} tag={tag} />))}
        </div>
        <div>
          {props.mod.downloads} subs &nbsp;
        updated: {formatDate(props.mod.lastUpdate)} &nbsp;
          {formatBytes(props.mod.modFileSize)}
        </div>
        <details>
          <summary>
            <span className={styles.summary}>{shortDescription(description.text)}</span>
            <span className={styles.details} dangerouslySetInnerHTML={{ __html: description.html }} />
          </summary>
        </details>
      </div>
    </article>
  )
}


function shortDescription(description: string, maxLength = 50) {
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