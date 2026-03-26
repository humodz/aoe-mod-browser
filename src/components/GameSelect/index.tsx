import { useAtom } from 'jotai'
import styles from './styles.module.css'
import { gameAtom } from '../../state/mods'

const games = [
  { id: 'aoede', label: 'I' },
  { id: 'aoe2de', label: 'II' },
  { id: 'aoe3de', label: 'III' },
  { id: 'aoe4', label: 'IV' },
  { id: 'aomr', label: 'R' },
]

export function GameSelect() {
  const [selectedGame, setGame] = useAtom(gameAtom)

  return <form className={styles.form}>
    {games.map((game) => <label key={game.id}>
      {game.label}
      <input
        type="radio"
        name="game"
        value={game.id}
        checked={selectedGame === game.id}
        onChange={() => {
          setGame(game.id)
        }}
      />
    </label>)}
  </form>
}