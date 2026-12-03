import { MonsterMoveSet } from "@/models/character";
import { CellPos, CellStatus, Entity } from "@/models/grid";
import { MatchState } from "@/models/match";
import { PlayerPosition, PlayerType, PlayerWithUser } from "@/models/player";

interface GetMonsterMovePreviewParams {
  matchState: MatchState;
  players: PlayerWithUser[];
  grid: { status: CellStatus }[][];
  targetCell: CellPos;
}

function getMonsterPlayer(
  matchState: MatchState,
  players: PlayerWithUser[],
): PlayerWithUser | undefined {
  const monsterState =
    matchState.player.type === PlayerType.MONSTER ? matchState.player : matchState.enemy;

  return players.find(
    (player) =>
      player.type === PlayerType.MONSTER &&
      player.id === monsterState?.id &&
      player.monster != null,
  );
}

export function getMonsterMoveSet(
  matchState: MatchState,
  players: PlayerWithUser[],
): MonsterMoveSet[] {
  return getMonsterPlayer(matchState, players)?.monster?.moveSet ?? [];
}

export function isMonsterMoveCellEnabled(
  targetCell: CellPos,
  occupiedCells: PlayerPosition[],
  moveSet: MonsterMoveSet[],
  grid: { status: CellStatus }[][],
): boolean {
  const rows = grid.length;
  const columns = grid[0]?.length ?? 0;

  if (!occupiedCells.length) return false;

  return moveSet.some(({ rowDirection, colDirection, distance }) => {
    if (distance <= 0 || (rowDirection === 0 && colDirection === 0)) {
      return false;
    }

    for (let step = 1; step <= distance; step++) {
      const offsetRow = rowDirection * step;
      const offsetCol = colDirection * step;

      const reachableCells = occupiedCells.map(({ row, column }) => ({
        row: row + offsetRow,
        column: column + offsetCol,
      }));

      const isWithinBounds = reachableCells.every(
        ({ row, column }) => row >= 0 && row < rows && column >= 0 && column < columns,
      );

      if (!isWithinBounds) break;

      const isPathClear = reachableCells.every(({ row, column }) => {
        const cell = grid[row]?.[column];
        return !!cell && cell.status !== CellStatus.DESTROYED;
      });

      if (!isPathClear) break;

      if (
        reachableCells.some(
          ({ row, column }) => row === targetCell.row && column === targetCell.column,
        )
      ) {
        return true;
      }
    }

    return false;
  });
}

function getMonsterSize(
  matchState: MatchState,
  players: PlayerWithUser[],
): { height: number; width: number } {
  const monster = getMonsterPlayer(matchState, players)?.monster;

  return {
    height: monster?.height || 0,
    width: monster?.width || 0,
  };
}

export function getMonsterMovePreview({
  matchState,
  players,
  grid,
  targetCell,
}: GetMonsterMovePreviewParams): CellPos[] {
  const { height, width } = getMonsterSize(matchState, players);
  const moveSet = getMonsterMoveSet(matchState, players);

  if (!height || !width || !moveSet.length) return [];

  const rows = grid.length;
  const columns = grid[0]?.length ?? 0;

  const previewCells: CellPos[] = [];

  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      previewCells.push({
        row: targetCell.row + row,
        column: targetCell.column + column,
      });
    }
  }

  const isValidPosition = previewCells.every(({ row, column }) => {
    if (row < 0 || row >= rows || column < 0 || column >= columns) {
      return false;
    }

    const cell = grid[row]?.[column];

    return !!cell && cell.status !== CellStatus.DESTROYED;
  });

  if (!isValidPosition) return [];

  return previewCells;
}

export function getMonsterOccupiedCells(monsterEntity: Entity): PlayerPosition[] {
  const cells: CellPos[] = [];

  for (let row = 0; row < monsterEntity.height; row++) {
    for (let column = 0; column < monsterEntity.width; column++) {
      cells.push({
        row: monsterEntity.row + row,
        column: monsterEntity.column + column,
      });
    }
  }

  return cells.map(({ row, column }) => ({ row, column: column }));
}
