import { atom, useAtom, useAtomValue, useSetAtom, useStore } from 'jotai';
import { useState, useRef, useEffect } from 'react';
import type { Author } from '../../../api';
import { filtersAtom } from '../../../state/filters';
import { modAuthorsAtom } from '../../../state/mods';
import styles from './styles.module.css'
import useDebounce from 'react-debounced'

const authorTextAtom = atom(get => get(filtersAtom).authorText)

const authorImgAtom = atom(get => {
  const img = get(filtersAtom).author?.img;

  if (!img) {
    return undefined
  } else {
    return `url("${encodeURI(img)}")`
  }
})

export function AuthorInput() {
  const store = useStore()
  const setFilters = useSetAtom(filtersAtom)
  const [authors] = useAtom(modAuthorsAtom)
  const [suggestedAuthors, setSuggestedAuthors] = useState<Author[] | null>(null)
  const authorInputRef = useRef<HTMLInputElement>(null)
  const debounce = useDebounce(300)

  const onAuthorChange = () => {
    debounce(() => {
      if (!authorInputRef.current) {
        return
      }

      if (!authorInputRef.current.value) {
        setFilters(f => ({ ...f, author: null }))
        return
      }

      const searchTerm = authorInputRef.current.value.toLowerCase()
      const suggestions = authors.filter(it => it.name.toLowerCase().includes(searchTerm)).slice(0, 10)
      setSuggestedAuthors(suggestions)

    })
  }

  const onPickAuthor = (author: Author) => {
    if (!authorInputRef.current) {
      return
    }

    setSuggestedAuthors([])
    setFilters(f => ({ ...f, author, authorText: author.name }))
  }

  const onBlur = () => {
    setSuggestedAuthors(null)

    if (!authorInputRef.current?.value) {
      setFilters(f => ({ ...f, author: null }))
    }
  }

  useEffect(() => {
    const unsub = store.sub(authorTextAtom, () => {
      if (!authorInputRef.current) {
        return
      }

      authorInputRef.current.value = store.get(authorTextAtom)
    })

    return unsub
  }, [store])

  const authorImg = useAtomValue(authorImgAtom)

  return (
    <>
      <label>
        Author
        <input
          className={styles.input}
          style={{
            paddingLeft: authorImg ? '2rem' : undefined,
            backgroundImage: authorImg
          }}
          ref={authorInputRef}
          onChange={onAuthorChange}
          onFocus={onAuthorChange}
          onBlur={() => setTimeout(onBlur, 100)}
          name="author"
          autoComplete="off"
        />
      </label>
      <div className={styles.suggestedAuthors}>
        <div>
          {suggestedAuthors?.map((author) => {
            return (
              <div key={author.id} onClick={() => onPickAuthor(author)}>
                <img className={styles.authorImg} src={author.img} />{' '}
                {author.name}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
