import Image from "next/image";

import cx from "@/helpers/classnameCombination";
import { CellPos, CellStatus } from "@/models/grid";

interface GameGridCellProps {
  cell: { status: CellStatus };
  row: number;
  column: number;
  isEnabled: boolean;
  highlightedCells: CellPos[];
  setHoveredCell: (cell: CellPos | null) => void;
  handleCellSelection: (row: number, column: number) => void;
}

export default function GameGridCell({
  cell,
  row,
  column,
  isEnabled,
  highlightedCells,
  setHoveredCell,
  handleCellSelection,
}: GameGridCellProps) {
  const isHighlighted = highlightedCells.some(
    (selectedCell) => selectedCell.row === row && selectedCell.column === column,
  );

  return (
    <div
      className={cx(
        "min-w-0 flex-1 border-r border-b border-highlight",
        cell.status === CellStatus.DESTROYED || !isEnabled
          ? "cursor-not-allowed bg-background"
          : "",
        cell.status !== CellStatus.DESTROYED && isEnabled
          ? "cursor-pointer hover:bg-danger/60"
          : "",
        isEnabled && !isHighlighted ? "bg-gray-600" : "",
        isHighlighted ? "bg-danger" : "",
      )}
      onMouseEnter={() => {
        if (!isEnabled || cell.status === CellStatus.DESTROYED) return;
        setHoveredCell({ row, column });
      }}
      onMouseLeave={() => setHoveredCell(null)}
      onClick={() => handleCellSelection(row, column)}
    >
      {cell.status === CellStatus.DESTROYED && (
        <Image
          src="/images/destroyed-cell-sprite.webp"
          alt="destroyed cell sprite"
          width={64}
          height={64}
          className="h-full w-full object-contain opacity-40 [image-rendering:pixelated]"
        />
      )}
    </div>
  );
}
