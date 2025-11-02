import { BOARD_ROWS, BOARD_COLS } from '@/entities/game'
import styles from './board.module.css'

interface BoardProps {
  children: React.ReactNode
}

export const Board = ({ children }: BoardProps) => {
  return (
    <div className={styles.board}>
      {children}
    </div>
  )
}

export const BoardGrid = () => {
  return (
    <div className={styles.grid}>
      {Array.from({ length: BOARD_ROWS }).map((_, row) => (
        Array.from({ length: BOARD_COLS }).map((_, col) => (
          <div key={`${row}-${col}`} className={styles.gridCell} />
        ))
      ))}
    </div>
  )
}