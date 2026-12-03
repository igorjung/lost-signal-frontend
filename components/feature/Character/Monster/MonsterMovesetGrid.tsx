"use client";

import { MonsterMoveSet } from "@/models/character";

interface MonsterMovesetGridProps {
  moveSet: MonsterMoveSet[];
}

export default function MonsterMovesetGrid({ moveSet }: MonsterMovesetGridProps) {
  const availableCells = new Set<string>();
  availableCells.add(`${0}-${0}`);

  moveSet.forEach(({ rowDirection, colDirection, distance }) => {
    if (rowDirection < 0 || colDirection < 0 || (rowDirection === 0 && colDirection === 0)) {
      return;
    }

    for (let step = 1; step <= distance; step++) {
      const row = rowDirection * step;
      const column = colDirection * step;

      availableCells.add(`${row}-${column}`);
    }
  });

  if (availableCells.size === 0) return null;

  const cells = Array.from(availableCells).map((cell) => {
    const [row, column] = cell.split("-").map(Number);

    return { row, column };
  });

  const minRow = Math.min(...cells.map(({ row }) => row));
  const minCol = Math.min(...cells.map(({ column }) => column));

  const maxRow = Math.max(...cells.map(({ row }) => row));
  const maxCol = Math.max(...cells.map(({ column }) => column));

  const gridRowSize = maxRow - minRow + 1;
  const gridColSize = maxCol - minCol + 1;

  return (
    <div
      className="grid w-fit gap-1"
      style={{
        gridTemplateColumns: `repeat(${gridColSize}, 32px)`,
        gridTemplateRows: `repeat(${gridRowSize}, 32px)`,
      }}
    >
      {cells.map(({ row, column }) => (
        <div
          key={`${row}-${column}`}
          className="size-8 border border-danger"
          style={{
            gridRow: row - minRow + 1,
            gridColumn: column - minCol + 1,
          }}
        />
      ))}
    </div>
  );
}
