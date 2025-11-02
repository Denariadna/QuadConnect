import { PLAYER_1, PLAYER_2 } from '@/entities/game'
import styles from './cell.module.css'

interface CellProps {
  player?: typeof PLAYER_1 | typeof PLAYER_2 | null
  isWinCell?: boolean
  onClick?: () => void
  isClickable?: boolean
}

export const Cell = ({ player, isWinCell = false, onClick, isClickable = false }: CellProps) => {
  return (
    <div 
      className={`${styles.cell} ${isClickable ? styles.clickable : ''}`}
      onClick={isClickable ? onClick : undefined}
    >
      <div 
        className={`${styles.chip} ${player ? styles[player] : ''} ${isWinCell && player ? styles.win : ''}`}
      />
    </div>
  )
}