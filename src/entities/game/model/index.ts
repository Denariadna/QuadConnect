// Public API для model сегмента
export type {
  Player,
  Position,
  GameResult,
  GameStep,
  ValidationResult,
  MoveSequence,
  BoardState,
} from './types';

export {
  BOARD_ROWS,
  BOARD_COLS,
  WIN_LENGTH,
  PLAYER_1,
  PLAYER_2,
  GAME_WAITING,
  GAME_PENDING,
  GAME_WIN,
  GAME_DRAW,
  WIN_DIRECTIONS,
  MIN_COLUMN,
  MAX_COLUMN,
} from './constants';