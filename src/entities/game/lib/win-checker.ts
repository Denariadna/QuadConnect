import { BOARD_ROWS, BOARD_COLS, WIN_LENGTH, WIN_DIRECTIONS, type Position, type Player } from '../model';

export class WinChecker {
  // Проверяет, есть ли победная комбинация для последнего хода
  checkWin(board: (Player | null)[][], lastMove: Position, player: Player): Position[] | null {
    const [row, col] = lastMove;

    // Проверяем все направления
    for (const [dr, dc] of WIN_DIRECTIONS) {
      const winningPositions = this.checkDirection(board, row, col, dr, dc, player);
      if (winningPositions) {
        return winningPositions;
      }
    }

    return null;
  }

  // Проверяет направление на наличие победной комбинации
  private checkDirection(
    board: (Player | null)[][],
    startRow: number,
    startCol: number,
    deltaRow: number,
    deltaCol: number,
    player: Player
  ): Position[] | null {
    const positions: Position[] = [];
    
    // Проверяем в обе стороны от стартовой позиции
    for (let i = -WIN_LENGTH + 1; i < WIN_LENGTH; i++) {
      const row = startRow + i * deltaRow;
      const col = startCol + i * deltaCol;

      // Проверяем границы доски
      if (row >= 0 && row < BOARD_ROWS && col >= 0 && col < BOARD_COLS) {
        if (board[row][col] === player) {
          positions.push([row, col]);
          // Если нашли 4 подряд - возвращаем позиции
          if (positions.length === WIN_LENGTH) {
            return positions;
          }
        } else {
          // Сбрасываем если последовательность прервана
          positions.length = 0;
        }
      } else {
        // Сбрасываем если вышли за границы
        positions.length = 0;
      }
    }

    return null;
  }

  // Проверка ничьи (все ячейки заполнены)
  checkDraw(board: (Player | null)[][]): boolean {
    return board.every(row => row.every(cell => cell !== null));
  }
}