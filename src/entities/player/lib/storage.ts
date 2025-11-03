import type { PlayerStats } from '../model/types'
import { STORAGE_KEYS } from '../model/constants'

export class PlayerStorage {
  static savePlayers(player1Name: string, player2Name: string): void {
    try {
      const players = { player1Name, player2Name }
      localStorage.setItem(STORAGE_KEYS.PLAYERS, JSON.stringify(players))
    } catch (error) {
      console.error('Failed to save players to localStorage:', error)
    }
  }

  static loadPlayers(): { player1Name: string; player2Name: string } | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PLAYERS)
      if (saved) {
        return JSON.parse(saved) as { player1Name: string; player2Name: string }
      }
    } catch (error) {
      console.error('Failed to load players from localStorage:', error)
    }
    return null
  }

  static saveStats(stats: PlayerStats): void {
    try {
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats))
    } catch (error) {
      console.error('Failed to save stats to localStorage:', error)
    }
  }

  static loadStats(): PlayerStats | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STATS)
      if (saved) {
        return JSON.parse(saved) as PlayerStats
      }
    } catch (error) {
      console.error('Failed to load stats from localStorage:', error)
    }
    return null
  }

  static clearStats(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.STATS)
    } catch (error) {
      console.error('Failed to clear stats from localStorage:', error)
    }
  }
}

