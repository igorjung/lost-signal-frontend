import { CharacterPresentation } from "./character";
import { Cell } from "./grid";
import { PlayerPosition, PlayerType } from "./player";

export type GameCellPresentation = Omit<Cell, "status"> & {
  status: Cell["status"] | 1;
};

export interface GameEntityPresentation {
  id: string;
  type: PlayerType;
  positions: readonly PlayerPosition[];
}

export interface GameHistoryEntry {
  id: string;
  text: string;
}

export interface GamePresentation {
  round: number;
  currentTurn: PlayerType;
  character: CharacterPresentation;
  grid: readonly (readonly GameCellPresentation[])[];
  entities: readonly GameEntityPresentation[];
  history: readonly GameHistoryEntry[];
}
