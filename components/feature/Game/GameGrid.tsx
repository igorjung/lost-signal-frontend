import { useMemo, useState } from "react";

import GameGridCell from "@/components/feature/Game/GameGridCell";
import gameGridEntities from "@/helpers/gameGridEntities";
import {
  getMonsterMovePreview,
  getMonsterMoveSet,
  getMonsterOccupiedCells,
  isMonsterMoveCellEnabled,
} from "@/helpers/monsterMovement";
import { CellPos } from "@/models/grid";
import { MatchState } from "@/models/match";
import { PlayerType, PlayerWithUser } from "@/models/player";

import GameGridEntity from "./GameGridEntity";

interface GameGridProps {
  matchState: MatchState;
  players: PlayerWithUser[];
  selectedCells: CellPos[];
  isEnabled: boolean;
  onSelectCell?: (cells: CellPos[]) => void;
}

export default function GameGrid({
  matchState,
  players,
  selectedCells,
  isEnabled,
  onSelectCell,
}: GameGridProps) {
  const { grid } = matchState;
  const entities = gameGridEntities(matchState);
  const columns = grid[0]?.length ?? 0;
  const [hoveredCell, setHoveredCell] = useState<CellPos | null>(null);

  const moveSet = useMemo(() => getMonsterMoveSet(matchState, players), [matchState, players]);

  const monsterEntity = entities.find((entity) => entity.type === PlayerType.MONSTER);

  const occupiedCells = useMemo(() => {
    if (!monsterEntity) return [];

    return getMonsterOccupiedCells(monsterEntity);
    // eslint-disable-next-line react-hooks/preserve-manual-memoization
  }, [monsterEntity]);

  const previewCells = useMemo(() => {
    if (!hoveredCell || !isEnabled) return [];

    if (!isMonsterMoveCellEnabled(hoveredCell, occupiedCells, moveSet, grid)) {
      return [];
    }

    return getMonsterMovePreview({
      matchState,
      players,
      grid,
      targetCell: hoveredCell,
    });
  }, [matchState, players, grid, hoveredCell, isEnabled, moveSet, occupiedCells]);

  const highlightedCells = selectedCells.length > 0 ? selectedCells : previewCells;

  const handleCellSelection = (row: number, column: number) => {
    const targetCell = { row, column };

    if (!isEnabled || !isMonsterMoveCellEnabled(targetCell, occupiedCells, moveSet, grid)) {
      onSelectCell?.([]);
      return;
    }

    const nextSelection = getMonsterMovePreview({
      matchState,
      players,
      grid,
      targetCell,
    });

    onSelectCell?.(nextSelection);
  };

  return (
    <section className="flex w-full items-center justify-center rounded-sm border-2 border-highlight p-4 sm:p-8 lg:h-123">
      <div
        className="relative w-full max-w-125 border-t border-l border-highlight/70"
        style={{ aspectRatio: `${columns * 500} / ${grid.length * 420}` }}
      >
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="flex" style={{ height: `${100 / grid.length}%` }}>
            {row.map((cell, column) => {
              const cellPosition = { row: rowIndex, column };

              const isMoveEnabled =
                isEnabled && isMonsterMoveCellEnabled(cellPosition, occupiedCells, moveSet, grid);

              return (
                <GameGridCell
                  key={`${rowIndex}-${column}`}
                  cell={cell}
                  row={rowIndex}
                  column={column}
                  isEnabled={isMoveEnabled}
                  highlightedCells={highlightedCells}
                  setHoveredCell={setHoveredCell}
                  handleCellSelection={handleCellSelection}
                />
              );
            })}
          </div>
        ))}

        {entities.map((entity) => (
          <GameGridEntity key={entity.id} entity={entity} players={players} grid={grid} />
        ))}
      </div>
    </section>
  );
}
