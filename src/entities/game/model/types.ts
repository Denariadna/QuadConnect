// Базовые типы игры
import {
  PLAYER_1,
  PLAYER_2,
  GAME_WAITING,
  GAME_PENDING, 
  GAME_WIN,
  GAME_DRAW
} from './constants';

export type Player = typeof PLAYER_1 | typeof PLAYER_2;
export type Position = [number, number]; // [row, col]
export type GameResult = typeof GAME_WAITING | typeof GAME_PENDING | typeof GAME_WIN | typeof GAME_DRAW;

export interface GameStep {
  player_1: Position[];
  player_2: Position[];
  board_state: GameResult;
  winner?: {
    who: Player;
    positions: Position[];
  };
}

export interface ValidationResult {
  [stepKey: string]: GameStep; // step_0, step_1, step_2, etc.
}

export type MoveSequence = number[]; // Номера столбцов: 0 < x <= 6

export interface BoardState {
  cells: (Player | null)[][];
  currentPlayer: Player;
  gameStatus: GameResult;
  winner?: Player;
  winningPositions?: Position[];
}