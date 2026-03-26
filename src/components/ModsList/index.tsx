import { useAtomValue } from 'jotai'
import { ModSummary } from '../ModSummary'
import { useEffect, useRef, useState } from 'react'
import { filteredModsAtom } from '../../state/results'

export function ModsList() {
  const mainRef = useRef<HTMLElement>(null)
  const pageSize = 100

  const [count, setCount] = useState(pageSize)
  const filteredMods = useAtomValue(filteredModsAtom)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCount(pageSize)

    if (mainRef.current) {
      mainRef.current.scrollTop = 0
    }
  }, [filteredMods])

  const page = filteredMods.slice(0, count)
  const done = count >= filteredMods.length

  const paginationButton = (
      <button disabled={done} onClick={() => setCount(c => c + pageSize)}>
        {
          !done
            ? <>Show more ({count} of {filteredMods.length})</>
            : <>Showing everything ({filteredMods.length} mods)</>
        }
      </button>
  )


  return <main ref={mainRef}>
    <div style={{ display: 'flex', alignItems: 'middle', justifyContent: 'center'}}>
      {filteredMods.length === 0 ? '' : `Found ${filteredMods.length} mods`}
    </div>
    {page.map((mod) => <ModSummary key={mod.modId} mod={mod} />)}
    <div style={{ display: 'flex', alignItems: 'middle', justifyContent: 'center'}}>
      {
        filteredMods.length === 0
          ? <p style={{ marginTop: '1rem' }}>No results found</p>
          : paginationButton
      }
    </div>
  </main>
}
