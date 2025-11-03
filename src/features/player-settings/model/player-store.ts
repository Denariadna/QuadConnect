import { useState, useEffect } from 'react'
import { PlayerStorage, DEFAULT_PLAYER_1_NAME, DEFAULT_PLAYER_2_NAME } from '@/entities/player'

export function usePlayerStore() {
  const [player1Name, setPlayer1Name] = useState<string>(DEFAULT_PLAYER_1_NAME)
  const [player2Name, setPlayer2Name] = useState<string>(DEFAULT_PLAYER_2_NAME)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const saved = PlayerStorage.loadPlayers()
    if (saved) {
      setPlayer1Name(saved.player1Name)
      setPlayer2Name(saved.player2Name)
    }
    setIsInitialized(true)
  }, [])

  const updatePlayers = (name1: string, name2: string) => {
    setPlayer1Name(name1)
    setPlayer2Name(name2)
    PlayerStorage.savePlayers(name1, name2)
  }

  return {
    player1Name,
    player2Name,
    updatePlayers,
    isInitialized,
  }
}

