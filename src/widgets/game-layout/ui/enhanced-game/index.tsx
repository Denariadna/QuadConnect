import { ScoreSidebar } from '@/features/game-statistics'
import { PLAYER_1, PLAYER_2 } from '@/entities/game'
import type { PlayerStats } from '@/entities/player'
import styles from './enhanced-game.module.css'

interface EnhancedGameProps {
  board: React.ReactNode
  player1Stats: PlayerStats['player1']
  player2Stats: PlayerStats['player2']
  currentPlayer: typeof PLAYER_1 | typeof PLAYER_2
  winner: typeof PLAYER_1 | typeof PLAYER_2 | null
  onResetStats: () => void
}

export const EnhancedGame = ({
  board,
  player1Stats,
  player2Stats,
  currentPlayer,
  winner,
}: EnhancedGameProps) => {
  return (
    <div className={styles.layout}>
      <ScoreSidebar
        player={player1Stats}
        isPlayer1={true}
        isCurrentTurn={currentPlayer === PLAYER_1 && !winner}
        isWinner={winner === PLAYER_1}
      />
      
      <div className={styles.boardWrapper}>
        {board}
      </div>
      
      <ScoreSidebar
        player={player2Stats}
        isPlayer1={false}
        isCurrentTurn={currentPlayer === PLAYER_2 && !winner}
        isWinner={winner === PLAYER_2}
      />
    </div>
  )
}

