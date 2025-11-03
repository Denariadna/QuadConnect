import type { Player } from '@/entities/player'
import styles from './score-sidebar.module.css'
import { User } from 'lucide-react';
import { Trophy } from 'lucide-react';

interface ScoreSidebarProps {
  player: Player
  isPlayer1: boolean
  isCurrentTurn?: boolean
  isWinner?: boolean
}

export const ScoreSidebar = ({ 
  player, 
  isPlayer1, 
  isCurrentTurn = false,
  isWinner = false 
}: ScoreSidebarProps) => {
  const playerColor = isPlayer1 ? 'player1' : 'player2'

  return (
    <div className={`${styles.sidebar} ${styles[playerColor]} ${isCurrentTurn ? styles.activeTurn : ''} ${isWinner ? styles.winner : ''}`}>
      <div className={styles.icon}>
        {isWinner ? <Trophy /> : <User/>}
      </div>
      <div className={styles.name}>{player.name}</div>
      <div className={styles.winsLabel}>Побед</div>
      <div className={styles.winsValue} key={player.wins}>
        {player.wins}
      </div>
      {isCurrentTurn && (
        <div className={styles.turnIndicator}>Ходит</div>
      )}
      {isWinner && (
        <div className={styles.winnerIndicator}>Победитель!</div>
      )}
    </div>
  )
}

