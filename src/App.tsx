import { useState } from 'react'
import { Button, Cell, Board, BoardGrid } from '@/shared/ui'
import { GameValidator, PLAYER_1, PLAYER_2 } from '@/entities/game'
import './App.css'

function App() {
  const [moves, setMoves] = useState<number[]>([])
  const [currentPlayer, setCurrentPlayer] = useState<typeof PLAYER_1 | typeof PLAYER_2>(PLAYER_1)
  const [gameStatus, setGameStatus] = useState<'waiting' | 'pending' | 'win' | 'draw'>('pending')
  const [winner, setWinner] = useState<typeof PLAYER_1 | typeof PLAYER_2 | null>(null)
  const [winningPositions, setWinningPositions] = useState<[number, number][]>([])

  const validator = new GameValidator()

  const handleColumnClick = (column: number) => {
    if (gameStatus !== 'pending') return

    const newMoves = [...moves, column]
    setMoves(newMoves)

    try {
      const result = validator.validate(newMoves)
      const lastStep = Object.values(result).pop()

      if (lastStep) {
        setGameStatus(lastStep.board_state)
        
        if (lastStep.board_state === 'win' && lastStep.winner) {
          setWinner(lastStep.winner.who)
          setWinningPositions(lastStep.winner.positions)
        }
      }

      // Переключаем игрока
      setCurrentPlayer(currentPlayer === PLAYER_1 ? PLAYER_2 : PLAYER_1)
    } catch (error) {
      console.error('Invalid move:', error)
    }
  }

  const restartGame = () => {
    setMoves([])
    setCurrentPlayer(PLAYER_1)
    setGameStatus('pending')
    setWinner(null)
    setWinningPositions([])
  }

  const getCellState = (row: number, col: number) => {
    try {
      const result = validator.validate(moves)
      const lastStep = Object.values(result).pop()
      
      if (!lastStep) return null

      const isPlayer1Cell = lastStep.player_1.some(([r, c]) => r === row && c === col)
      const isPlayer2Cell = lastStep.player_2.some(([r, c]) => r === row && c === col)

      if (isPlayer1Cell) return PLAYER_1
      if (isPlayer2Cell) return PLAYER_2
      return null
    } catch {
      return null
    }
  }

  const isColumnFull = (column: number) => {
    // Простая проверка - если в столбце уже 6 фишек, он полный
    const movesInColumn = moves.filter(move => move === column)
    return movesInColumn.length >= 6
  }

  return (
    <div className="app">
      <h1>🎮 Quad Connect</h1>
      
      <div style={{ marginBottom: '8px' }}>
        <div style={{ 
          fontSize: 'clamp(14px, 2.5vw, 18px)', 
          marginBottom: '8px',
          color: 'var(--color-text-primary)',
          textShadow: '0 2px 8px var(--color-board-shadow)',
          fontWeight: 600,
          letterSpacing: '0.02em'
        }}>
          {gameStatus === 'pending' && `Сейчас ходит: ${currentPlayer === PLAYER_1 ? '🔴 Игрок 1' : '🟡 Игрок 2'}`}
          {gameStatus === 'win' && `🎉 Победил: ${winner === PLAYER_1 ? '🔴 Игрок 1' : '🟡 Игрок 2'}`}
          {gameStatus === 'draw' && '🤝 Ничья!'}
        </div>
        
        <Button onClick={restartGame} variant="secondary" style={{ padding: '8px 16px', fontSize: '14px' }}>
          Новая игра
        </Button>
      </div>

      <Board>
        <BoardGrid />
        <div style={{ 
          display: 'grid', 
          gridTemplateRows: 'repeat(6, clamp(35px, 8vw, 50px))',
          gridTemplateColumns: 'repeat(7, clamp(35px, 8vw, 50px))',
          gap: 'clamp(3px, 0.8vw, 5px)',
          position: 'relative',
          zIndex: 1
        }}>
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 7 }).map((_, col) => {
              const player = getCellState(row, col)
              const isWinCell = winningPositions.some(([r, c]) => r === row && c === col)
              
              return (
                <Cell
                  key={`${row}-${col}`}
                  player={player}
                  isWinCell={isWinCell}
                />
              )
            })
          )}
        </div>

        {/* Кнопки для ходов */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, clamp(35px, 8vw, 50px))',
          gap: 'clamp(3px, 0.8vw, 5px)',
          marginTop: 'clamp(6px, 1.5vw, 10px)',
          justifyContent: 'center'
        }}>
          {Array.from({ length: 7 }).map((_, col) => (
            <Button
              key={col}
              onClick={() => handleColumnClick(col + 1)}
              disabled={gameStatus !== 'pending' || isColumnFull(col + 1)}
              style={{ 
                padding: 'clamp(4px, 1vw, 6px)',
                fontSize: 'clamp(10px, 2vw, 12px)',
                minWidth: '0'
              }}
            >
              {col + 1}
            </Button>
          ))}
        </div>
      </Board>

      <div style={{ 
        marginTop: '8px', 
        fontSize: 'clamp(11px, 1.5vw, 13px)', 
        color: 'var(--color-text-secondary)',
        textShadow: '0 1px 4px var(--color-board-shadow)',
        fontWeight: 500,
        maxHeight: '20px',
        overflow: 'hidden'
      }}>
        Ходы: {moves.length > 10 ? `${moves.slice(-10).join(', ')}...` : (moves.join(', ') || 'нет ходов')}
      </div>
    </div>
  )
}

export default App