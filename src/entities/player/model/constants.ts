import { PLAYER_1, PLAYER_2 } from '@/entities/game'

export const DEFAULT_PLAYER_1_NAME = 'Игрок 1'
export const DEFAULT_PLAYER_2_NAME = 'Игрок 2'

export const PLAYER_COLORS = {
  [PLAYER_1]: 'red',
  [PLAYER_2]: 'yellow',
} as const

export const STORAGE_KEYS = {
  PLAYERS: 'connect-four-players',
  STATS: 'connect-four-stats',
} as const

