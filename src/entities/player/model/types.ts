export interface Player {
  id: string
  name: string
  color: string
  wins: number
}

export interface PlayerStats {
  player1: Player
  player2: Player
}

