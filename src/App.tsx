import { useState, useMemo, useCallback } from 'react'
import { Button, Cell, Board, BoardGrid } from '@/shared/ui'
import { GameValidator, PLAYER_1, PLAYER_2, type Position } from '@/entities/game'
import './App.css'

function App() {
  const [moves, setMoves] = useState<number[]>([])
  const [currentPlayer, setCurrentPlayer] = useState<typeof PLAYER_1 | typeof PLAYER_2>(PLAYER_1)
  const [gameStatus, setGameStatus] = useState<'waiting' | 'pending' | 'win' | 'draw'>('pending')
  const [winner, setWinner] = useState<typeof PLAYER_1 | typeof PLAYER_2 | null>(null)
  const [winningPositions, setWinningPositions] = useState<Position[]>([])
  const [error, setError] = useState<string>('')

  const validator = useMemo(() => new GameValidator(), [])

  // Валидируем moves и получаем состояние доски
  const boardState = useMemo(() => {
    try {
      setError('')
      return validator.validate(moves)
    } catch (validationError) {
      const errorMessage = validationError instanceof Error ? validationError.message : 'Unknown validation error'
      setError(errorMessage)
      console.error('Validation error:', validationError)
      return null
    }
  }, [moves, validator])

  const handleColumnClick = useCallback((column: number) => {
    if (gameStatus !== 'pending') return

    const newMoves = [...moves, column]
    
    try {
      const result = validator.validate(newMoves)
      setMoves(newMoves)
      
      const lastStep = Object.values(result).pop()
      if (lastStep) {
        setGameStatus(lastStep.board_state)
        if (lastStep.board_state === 'win' && lastStep.winner) {
          setWinner(lastStep.winner.who)
          setWinningPositions(lastStep.winner.positions)
        } else if (lastStep.board_state === 'draw') {
          setGameStatus('draw')
        }
      }
      
      setCurrentPlayer(currentPlayer === PLAYER_1 ? PLAYER_2 : PLAYER_1)
    } catch (moveError) {
      const errorMessage = moveError instanceof Error ? moveError.message : 'Invalid move'
      setError(errorMessage)
      setTimeout(() => setError(''), 3000)
    }
  }, [moves, gameStatus, currentPlayer, validator])

  const restartGame = () => {
    setMoves([])
    setCurrentPlayer(PLAYER_1)
    setGameStatus('pending')
    setWinner(null)
    setWinningPositions([])
    setError('')
  }

  const getCellState = useCallback((row: number, col: number) => {
    if (!boardState) return null
    
    const steps = Object.values(boardState)
    if (steps.length === 0) return null
    
    const lastStep = steps[steps.length - 1]
    
    const isPlayer1Cell = lastStep.player_1.some(([r, c]) => r === row && c === col)
    const isPlayer2Cell = lastStep.player_2.some(([r, c]) => r === row && c === col)
    
    if (isPlayer1Cell) return PLAYER_1
    if (isPlayer2Cell) return PLAYER_2
    return null
  }, [boardState])

  const isColumnFull = useCallback((column: number) => {
    const movesInColumn = moves.filter(move => move === column)
    return movesInColumn.length >= 6
  }, [moves])

  return (
    <div className="app">
      <h1>🎮 Quad Connect</h1>
      
      <div className="game-info">
        <div className="game-status">
          {gameStatus === 'pending' && (
            <div className="status-text">
              Сейчас ходит: <span className="player-name">{currentPlayer === PLAYER_1 ? '🔴 Игрок 1' : '🟡 Игрок 2'}</span>
            </div>
          )}
          {gameStatus === 'win' && (
            <div className="status-text winner">
              🎉 Победил: <span className="player-name">{winner === PLAYER_1 ? '🔴 Игрок 1' : '🟡 Игрок 2'}</span>
            </div>
          )}
          {gameStatus === 'draw' && (
            <div className="status-text draw">🤝 Ничья!</div>
          )}
        </div>
        
        <Button onClick={restartGame} variant="secondary">
          Новая игра
        </Button>
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      <div className="board-container">
        <Board>
        <BoardGrid />
        <div style={{ 
          display: 'grid', 
          gridTemplateRows: 'repeat(6, 50px)',
          gridTemplateColumns: 'repeat(7, 50px)',
          gap: '5px',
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

        {/* Кнопки для ходов - 7 колонок */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 50px)',
          gap: '5px',
          marginTop: '10px',
          justifyContent: 'center'
        }}>
          {Array.from({ length: 7 }).map((_, col) => (
            <Button
              key={col}
              onClick={() => handleColumnClick(col + 1)}
              disabled={gameStatus !== 'pending' || isColumnFull(col + 1)}
              style={{ 
                padding: '5px',
                fontSize: '12px'
              }}
            >
              {col + 1}
            </Button>
          ))}
        </div>
        </Board>
      </div>
    </div>
  )
}

export default App