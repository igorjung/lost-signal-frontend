import Image from "next/image";

import GameGridCell from "@/components/feature/Game/GameGridCell";
import cx from "@/helpers/classnameCombination";
import { Cell, CellPos, CellStatus } from "@/models/grid";
import { MatchState } from "@/models/match";
import { PlayerType } from "@/models/player";

interface GameGridProps {
  isEnabled: boolean;
  matchState: MatchState;
  selectedCell?: CellPos;
  onSelectCell: (row: number, col: number) => void;
}

const GameGrid = ({ isEnabled, matchState, selectedCell, onSelectCell }: GameGridProps) => {
  const { grid, player } = matchState;

  const handleCellClick = (row: number, col: number) => {
    onSelectCell(row, col);
  };

  const getAvailableCells = () => {
    const cells = new Set<string>();
    let isMonster = false;
    let playerRow = 0;
    let playerColumn = 0;

    if (!grid.length || !player) return cells;

    if (player.type === PlayerType.MONSTER) {
      isMonster = true;
      playerRow = player.pos.row;
      playerColumn = player.pos.column;
    }

    if (isMonster && matchState.round === 0) {
      grid[0].forEach((cell, colIndex) => {
        const isEmpty = cell.status === CellStatus.EMPTY;
        if (isEmpty) cells.add(`${0}-${colIndex}`);
      });
      return cells;
    }

    grid.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        const isEmpty = cell.status === CellStatus.EMPTY;

        if (isMonster) {
          const isMonsterCell = rowIndex === playerRow && colIndex === playerColumn;
          const isAdjacent =
            (rowIndex === playerRow && Math.abs(colIndex - playerColumn) === 1) ||
            (colIndex === playerColumn && Math.abs(rowIndex - playerRow) === 1);

          if (!isMonsterCell && isAdjacent && isEmpty) cells.add(`${rowIndex}-${colIndex}`);
        } else if (isEmpty) cells.add(`${rowIndex}-${colIndex}`);
      });
    });

    return cells;
  };

  const getSpriteCell = (cell: Cell, rowIndex: number, colIndex: number) => {
    if (!player) return "empty-cell";

    const showMonster =
      player.type === PlayerType.MONSTER &&
      rowIndex === player.pos.row &&
      colIndex === player.pos.column;
    if (showMonster) return "monster-cell";

    const showDestroyedCell = cell.status === CellStatus.DESTROYED;
    if (showDestroyedCell) return "destroyed-cell";

    return "empty-cell";
  };

  const availableCells = getAvailableCells();

  return (
    <div className="flex flex-col items-center justify-center">
      {grid.map((row, rowIndex) => (
        <ul
          key={rowIndex}
          className="flex items-center justify-center border-l border-t border-highlight"
        >
          {row.map((cell, colIndex) => {
            const sprite = getSpriteCell(cell, rowIndex, colIndex);
            const isCellEnabled = isEnabled && availableCells.has(`${rowIndex}-${colIndex}`);
            const isCellSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;

            return (
              <GameGridCell
                key={colIndex}
                isEnabled={isCellEnabled}
                isCellSelected={isCellSelected}
                onSelectCell={() => handleCellClick(rowIndex, colIndex)}
              >
                {
                  <Image
                    src={`/images/${sprite}-sprite.webp`}
                    alt={sprite}
                    width={64}
                    height={64}
                    className={cx(
                      "size-16 object-cover",
                      isCellEnabled || sprite !== "empty-cell" ? "opacity-100" : "opacity-50",
                    )}
                  />
                }
              </GameGridCell>
            );
          })}
        </ul>
      ))}
    </div>
  );
};

export default GameGrid;
