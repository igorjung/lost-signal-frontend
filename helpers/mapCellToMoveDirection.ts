import { MoveDirection } from "@/models/match";
import { PlayerPosition } from "@/models/player";

const mapCellToMoveDirection = (cell: { row: number; col: number }, playerPos: PlayerPosition) => {
  if (cell.row < playerPos.row) return MoveDirection.DOWN;
  if (cell.row > playerPos.row) return MoveDirection.UP;
  if (cell.col < playerPos.column) return MoveDirection.LEFT;
  if (cell.col > playerPos.column) return MoveDirection.RIGHT;
  return MoveDirection.UP;
};

export default mapCellToMoveDirection;
