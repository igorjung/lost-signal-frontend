export enum CellStatus {
  EMPTY = 0,
  DESTROYED = -1,
}

export interface CellPos {
  row: number;
  col: number;
}

export interface Cell {
  status: CellStatus;
}
