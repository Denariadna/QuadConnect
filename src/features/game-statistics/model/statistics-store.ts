import { useState, useEffect, useCallback } from 'react'
import { PLAYER_1, PLAYER_2 } from '@/entities/game'
import { PlayerStorage, type PlayerStats, DEFAULT_PLAYER_1_NAME, DEFAULT_PLAYER_2_NAME } from '@/entities/player'

export function useStatisticsStore(player1Name: string, player2Name: string) {
  const [stats, setStats] = useState<PlayerStats>(() => {
    const saved = PlayerStorage.loadStats()
    if (saved) {
      return {
        player1: saved.player1,
        player2: saved.player2,
      }
    }
    return {
      player1: {
        id: PLAYER_1,
        name: player1Name,
        color: 'red',
        wins: 0,
      },
      player2: {
        id: PLAYER_2,
        name: player2Name,
        color: 'yellow',
        wins: 0,
      },
    }
  })

  useEffect(() => {
    setStats(prev => ({
      ...prev,
      player1: { ...prev.player1, name: player1Name },
      player2: { ...prev.player2, name: player2Name },
    }))
  }, [player1Name, player2Name])

  useEffect(() => {
    PlayerStorage.saveStats(stats)
  }, [stats])

  const updateWin = useCallback((winner: typeof PLAYER_1 | typeof PLAYER_2) => {
    setStats(prev => ({
      ...prev,
      player1: {
        ...prev.player1,
        wins: winner === PLAYER_1 ? prev.player1.wins + 1 : prev.player1.wins,
      },
      player2: {
        ...prev.player2,
        wins: winner === PLAYER_2 ? prev.player2.wins + 1 : prev.player2.wins,
      },
    }))
  }, [])

  const resetStats = useCallback(() => {
    const newStats: PlayerStats = {
      player1: {
        id: PLAYER_1,
        name: player1Name || DEFAULT_PLAYER_1_NAME,
        color: 'red',
        wins: 0,
      },
      player2: {
        id: PLAYER_2,
        name: player2Name || DEFAULT_PLAYER_2_NAME,
        color: 'yellow',
        wins: 0,
      },
    }
    setStats(newStats)
    PlayerStorage.clearStats()
  }, [player1Name, player2Name])

  return {
    stats,
    updateWin,
    resetStats,
  }
}

