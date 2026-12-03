import { PlayerType } from "./player";

export enum CellStatus {
  EMPTY = 0,
  VISIBLE = 1,
  DESTROYED = -1,
}

export interface CellPos {
  row: number;
  column: number;
}

export interface Cell {
  status: CellStatus;
}

export interface Entity {
  id: string;
  type: PlayerType;
  row: number;
  column: number;
  height: number;
  width: number;
  clipPath: string | undefined;
}
