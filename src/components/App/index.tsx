import { useAtomValue } from 'jotai'
import { ModsList } from '../ModsList'
import { Sidebar } from '../Sidebar'
import styles from './styles.module.css'
import { modsQueryAtom } from '../../state/mods'

export function App() {
  const modsQuery = useAtomValue(modsQueryAtom)

  if (modsQuery.isLoading) {
    return <div className={styles.loading}>
      <div aria-busy="true"></div>
    </div>
  }

  if (modsQuery.error) {
    return <div className={styles.error}>
      {modsQuery.error.message}
      <pre>
        <code>{modsQuery.error.stack}</code>
      </pre>
    </div>
  }

  return (
    <div className={styles.root}>
      <Sidebar />
      <ModsList />
    </div>
  )
}
