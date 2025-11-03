// Размеры игрового поля
export const BOARD_ROWS = 6;
export const BOARD_COLS = 7;
export const WIN_LENGTH = 4;

//Игрок1 и игрок 2
export const PLAYER_1 = 'player_1' as const;
export const PLAYER_2 = 'player_2' as const;

//Состояния игры
export const GAME_WAITING = 'waiting' as const;
export const GAME_PENDING = 'pending' as const;
export const GAME_WIN = 'win' as const;
export const GAME_DRAW = 'draw' as const;

// Направления для проверки победы
export const WIN_DIRECTIONS = [
  [0, 1],   // горизонталь →
  [1, 0],   // вертикаль ↓
  [1, 1],   // диагональ ↘
  [1, -1],  // диагонал ↙
] as const;

// Ограничения по ходам
export const MIN_COLUMN = 1;
export const MAX_COLUMN = 7;