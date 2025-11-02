import { BOARD_ROWS, BOARD_COLS, type Position, type Player } from '../model';

// Рассчитывает позиции фишек на доске на основе последовательности ходов
export class BoardCalculator {
  private board: (Player | null)[][];

  //создание пустой доски на начало игры
  constructor() {
    this.board = Array.from({ length: BOARD_ROWS }, () => 
      Array.from({ length: BOARD_COLS }, () => null)
    );
  }

  // Добавляет фишку в указанный столбец
  addChip(column: number, player: Player): Position {
    // Ищем первую свободную ячейку снизу в столбце
    for (let row = BOARD_ROWS - 1; row >= 0; row--) {
      if (this.board[row][column] === null) {
        this.board[row][column] = player;
        return [row, column];
      }
    }
    throw new Error(`Column ${column} is full`);
  }

    // Возвращает текущее состояние доски
  getBoardState(): (Player | null)[][] {
    return this.board.map(row => [...row]);
  }

   // Сбрасывает состояние доски (окончание раунда)
  reset(): void {
    this.board = Array.from({ length: BOARD_ROWS }, () => 
      Array.from({ length: BOARD_COLS }, () => null)
    );
  }
}