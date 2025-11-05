import { useState, useMemo, useCallback, useEffect } from 'react'
import { Button, Cell, Board, BoardGrid } from '@/shared/ui'
import { GameValidator, PLAYER_1, PLAYER_2, type Position } from '@/entities/game'
import { usePlayerStore, PlayerNamesForm } from '@/features/player-settings'
import { useStatisticsStore } from '@/features/game-statistics'
import { EnhancedGame } from '@/widgets/game-layout'
import './App.css'

function App() {
  const [moves, setMoves] = useState<number[]>([])
  const [redoMoves, setRedoMoves] = useState<number[]>([])
  const [currentPlayer, setCurrentPlayer] = useState<typeof PLAYER_1 | typeof PLAYER_2>(PLAYER_1)
  const [gameStatus, setGameStatus] = useState<'waiting' | 'pending' | 'win' | 'draw'>('pending')
  const [winner, setWinner] = useState<typeof PLAYER_1 | typeof PLAYER_2 | null>(null)
  const [winningPositions, setWinningPositions] = useState<Position[]>([])
  const [error, setError] = useState<string>('')
  const [showNameForm, setShowNameForm] = useState(false)
  const HISTORY_LIMIT = 10

  const validator = useMemo(() => new GameValidator(), [])
  const { player1Name, player2Name, updatePlayers, isInitialized } = usePlayerStore()
  const { stats, updateWin, resetStats } = useStatisticsStore(player1Name, player2Name)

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

  // Состояние доски с учетом отмененных ходов (для ghost визуализации)
  const fullBoardState = useMemo(() => {
    try {
      const allMoves = [...moves, ...redoMoves]
      return validator.validate(allMoves)
    } catch {
      return null
    }
  }, [moves, redoMoves, validator])

  const appliedStep = useMemo(() => boardState ? Object.values(boardState).pop() : null, [boardState])
  const fullStep = useMemo(() => fullBoardState ? Object.values(fullBoardState).pop() : null, [fullBoardState])

  const handleColumnClick = useCallback((column: number) => {
    if (gameStatus !== 'pending') return

    const newMoves = [...moves, column]
    
    try {
      const result = validator.validate(newMoves)
      setMoves(newMoves)
      // новая ветка ходов — сбрасываем redo
      setRedoMoves([])
      
      const lastStep = Object.values(result).pop()
      if (lastStep) {
        setGameStatus(lastStep.board_state)
        if (lastStep.board_state === 'win' && lastStep.winner) {
          setWinner(lastStep.winner.who)
          setWinningPositions(lastStep.winner.positions)
          updateWin(lastStep.winner.who)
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
  }, [moves, gameStatus, currentPlayer, validator, updateWin])

  const recomputeFromMoves = useCallback((nextMoves: number[]) => {
    try {
      const result = validator.validate(nextMoves)
      const lastStep = Object.values(result).pop()
      if (lastStep) {
        setGameStatus(lastStep.board_state)
        if (lastStep.board_state === 'win' && lastStep.winner) {
          setWinner(lastStep.winner.who)
          setWinningPositions(lastStep.winner.positions)
        } else {
          setWinner(null)
          setWinningPositions([])
        }
      } else {
        setGameStatus('pending')
        setWinner(null)
        setWinningPositions([])
      }
      // Текущий игрок по четности хода
      const nextPlayer = nextMoves.length % 2 === 0 ? PLAYER_1 : PLAYER_2
      setCurrentPlayer(nextPlayer)
    } catch {
      // В случае ошибки — откат к пустому состоянию
      setGameStatus('pending')
      setWinner(null)
      setWinningPositions([])
      setCurrentPlayer(PLAYER_1)
    }
  }, [validator])

  const undo = useCallback(() => {
    if (moves.length === 0) return
    // ограничиваем историю отмен до HISTORY_LIMIT
    if (redoMoves.length >= HISTORY_LIMIT) return
    const last = moves[moves.length - 1]
    const nextMoves = moves.slice(0, -1)
    setMoves(nextMoves)
    setRedoMoves(prev => [...prev, last])
    recomputeFromMoves(nextMoves)
  }, [moves, redoMoves.length, recomputeFromMoves])

  const redo = useCallback(() => {
    if (redoMoves.length === 0) return
    const lastUndone = redoMoves[redoMoves.length - 1]
    const nextMoves = [...moves, lastUndone]
    setMoves(nextMoves)
    setRedoMoves(prev => prev.slice(0, -1))
    recomputeFromMoves(nextMoves)
  }, [moves, redoMoves, recomputeFromMoves])

  const restartGame = () => {
    setMoves([])
    setRedoMoves([])
    setCurrentPlayer(PLAYER_1)
    setGameStatus('pending')
    setWinner(null)
    setWinningPositions([])
    setError('')
  }

  const handleStartGame = () => {
    setShowNameForm(false)
  }

  const handleOpenNameForm = () => {
    setShowNameForm(true)
  }

  const getCellState = useCallback((row: number, col: number) => {
    if (!appliedStep) return null
    const isPlayer1Cell = appliedStep.player_1.some(([r, c]) => r === row && c === col)
    const isPlayer2Cell = appliedStep.player_2.some(([r, c]) => r === row && c === col)
    if (isPlayer1Cell) return PLAYER_1
    if (isPlayer2Cell) return PLAYER_2
    return null
  }, [appliedStep])

  // Возвращает ghost инфо: какому игроку принадлежит фишка, если она отменена
  const getGhostState = useCallback((row: number, col: number) => {
    if (!fullStep) return null
    // Если в примененной позиции уже есть фишка — не отображать ghost
    if (appliedStep) {
      const isApplied = appliedStep.player_1.concat(appliedStep.player_2).some(([r, c]) => r === row && c === col)
      if (isApplied) return null
    }
    const isPlayer1Ghost = fullStep.player_1.some(([r, c]) => r === row && c === col)
    const isPlayer2Ghost = fullStep.player_2.some(([r, c]) => r === row && c === col)
    if (isPlayer1Ghost) return PLAYER_1
    if (isPlayer2Ghost) return PLAYER_2
    return null
  }, [fullStep, appliedStep])

  const isColumnFull = useCallback((column: number) => {
    const movesInColumn = moves.filter(move => move === column)
    return movesInColumn.length >= 6
  }, [moves])

  // Горячие клавиши: Ctrl+Z (undo), Ctrl+Y (redo)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && !e.shiftKey && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault()
        undo()
      } else if (e.ctrlKey && (e.key === 'y' || e.key === 'Y')) {
        e.preventDefault()
        redo()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [undo, redo])

  if (!isInitialized) {
    return <div className="app">Загрузка...</div>
  }

  if (showNameForm) {
    return (
      <div className="app">
        <h1>🎮 Quad Connect</h1>
        <PlayerNamesForm
          player1Name={player1Name}
          player2Name={player2Name}
          onSave={updatePlayers}
          onStart={handleStartGame}
        />
      </div>
    )
  }

  const boardContent = (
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
            const ghostPlayer = getGhostState(row, col)
            const isWinCell = winningPositions.some(([r, c]) => r === row && c === col)
            
            return (
              <Cell
                key={`${row}-${col}`}
                player={player || ghostPlayer}
                isWinCell={isWinCell}
                isGhost={!player && !!ghostPlayer}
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
  )

  return (
    <div className="app">
      <h1>🎮 Quad Connect</h1>
      
      <div className="game-info">
        <div className="game-status">
          {gameStatus === 'pending' && (
            <div className="status-text">
              Сейчас ходит: <span className="player-name">{currentPlayer === PLAYER_1 ? `🔴 ${player1Name}` : `🟡 ${player2Name}`}</span>
            </div>
          )}
          {gameStatus === 'win' && (
            <div className="status-text winner">
              🎉 Победил: <span className="player-name">{winner === PLAYER_1 ? `🔴 ${player1Name}` : `🟡 ${player2Name}`}</span>
            </div>
          )}
          {gameStatus === 'draw' && (
            <div className="status-text draw">🤝 Ничья!</div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button onClick={restartGame} variant="secondary">
            Новая игра
          </Button>
          <Button onClick={undo} variant="secondary" disabled={moves.length === 0 || redoMoves.length >= HISTORY_LIMIT}>
            Undo (Ctrl+Z)
          </Button>
          <Button onClick={redo} variant="secondary" disabled={redoMoves.length === 0}>
            Redo (Ctrl+Y)
          </Button>
          <Button onClick={handleOpenNameForm} variant="secondary">
            Изменить имена
          </Button>
          <Button onClick={resetStats} variant="secondary">
            Сбросить счёт
          </Button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      <div className="board-container">
        <EnhancedGame
          board={boardContent}
          player1Stats={stats.player1}
          player2Stats={stats.player2}
          currentPlayer={currentPlayer}
          winner={winner}
          onResetStats={resetStats}
        />
      </div>
    </div>
  )
}

export default App