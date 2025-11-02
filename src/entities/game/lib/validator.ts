import { 
  type MoveSequence, 
  type ValidationResult, 
  type GameStep,
  PLAYER_1, 
  PLAYER_2, 
  GAME_WAITING, 
  GAME_PENDING, 
  GAME_WIN, 
  GAME_DRAW,
  MIN_COLUMN,
  MAX_COLUMN
} from '../model';
import { BoardCalculator } from './board-calculator';
import { WinChecker } from './win-checker';

// Валидатор последовательности ходов для игры "4 в ряд"
export class GameValidator {
  private boardCalculator: BoardCalculator;
  private winChecker: WinChecker;

  constructor() {
    this.boardCalculator = new BoardCalculator();
    this.winChecker = new WinChecker();
  }

  // Основная функция валидации
  validate(moves: MoveSequence): ValidationResult {
    const result: ValidationResult = {};
    
    // Step 0 - игра еще не началась
    result.step_0 = {
      player_1: [],
      player_2: [],
      board_state: GAME_WAITING
    };

    // Обрабатываем каждый ход
    for (let step = 1; step <= moves.length; step++) {
      const stepKey = `step_${step}` as keyof ValidationResult;
      result[stepKey] = this.processStep(moves.slice(0, step));
      
      // Если игра завершена, останавливаем обработку
      if (result[stepKey].board_state === GAME_WIN || result[stepKey].board_state === GAME_DRAW) {
        break;
      }
    }

    return result;
  }

  // Обрабатывает один шаг игры
  private processStep(moves: MoveSequence): GameStep {
    this.boardCalculator.reset();
    
    const player1Positions: [number, number][] = [];
    const player2Positions: [number, number][] = [];
    
    let lastMove: [number, number] | null = null;
    let lastPlayer: typeof PLAYER_1 | typeof PLAYER_2 = PLAYER_1;

    // Обрабатываем все ходы до текущего шага
    for (let i = 0; i < moves.length; i++) {
      const column = moves[i];
      const player = i % 2 === 0 ? PLAYER_1 : PLAYER_2;
      
      // Валидация номера столбца
      if (column < MIN_COLUMN || column > MAX_COLUMN) {
        throw new Error(`Invalid column number: ${column}. Must be between ${MIN_COLUMN} and ${MAX_COLUMN}`);
      }

      // Нормализуем номер столбца (из задания: 0 < x <= 6, но индексы с 0)
      const normalizedColumn = column - 1;
      
      try {
        const position = this.boardCalculator.addChip(normalizedColumn, player);
        
        if (player === PLAYER_1) {
          player1Positions.push(position);
        } else {
          player2Positions.push(position);
        }
        
        lastMove = position;
        lastPlayer = player;
      } catch {
        throw new Error(`Step ${i + 1}: Column ${column} is full`);
      }
    }

    // Проверяем состояние игры
    const board = this.boardCalculator.getBoardState();
    let boardState: typeof GAME_PENDING | typeof GAME_WIN | typeof GAME_DRAW = GAME_PENDING;
    let winner = undefined;

    if (lastMove) {
      const winningPositions = this.winChecker.checkWin(board, lastMove, lastPlayer);
      if (winningPositions) {
        boardState = GAME_WIN;
        winner = {
          who: lastPlayer,
          positions: winningPositions
        };
      } else if (this.winChecker.checkDraw(board)) {
        boardState = GAME_DRAW;
      }
    }

    return {
      player_1: player1Positions,
      player_2: player2Positions,
      board_state: boardState,
      ...(winner && { winner })
    };
  }
}