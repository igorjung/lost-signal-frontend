import { Cell, CellPos } from "./grid";
import { Player, PlayerPosition, PlayerType, PlayerWithUser } from "./player";

export enum MatchStatus {
  WAITING = "WAITING",
  PLAYING = "PLAYING",
  FINISHED = "FINISHED",
  CANCELLED = "CANCELLED",
  CHARACTER_SELECTION = "CHARACTER_SELECTION",
}

export enum MoveDirection {
  UP = "UP",
  DOWN = "DOWN",
  LEFT = "LEFT",
  RIGHT = "RIGHT",
}

export type GameStatePlayer =
  | { id: string; type: PlayerType.HERO; pos?: PlayerPosition }
  | { id: string; type: PlayerType.MONSTER; pos?: PlayerPosition[] };

export interface MatchState {
  currentTurnPlayerId: string;
  grid: Cell[][];
  player: GameStatePlayer;
  enemy?: GameStatePlayer;
  round: number;
}

export interface MatchFinishedEvent {
  winnerId: string;
  isSurrendered: boolean;
}

export interface AttackActionPayload extends CellPos {
  matchId: string;
}

export type MoveActionPayload = {
  matchId: string;
  direction: MoveDirection;
};

export type SurrenderActionPayload = {
  matchId: string;
};

export type MatchUpdatedEvent = MatchState;

export type Match = {
  id: string;
  state: MatchState;
  status: MatchStatus;
  winnerId?: string;
  startedAt?: string;
  finishedAt?: string;
  players: Player[];
};

export type GetMatchResponse = {
  match: {
    id: string;
    status: MatchStatus;
  };
  players: PlayerWithUser[];
};

export type CreateMatchResponse = {
  matchId: string;
  playerId: string;
};

export type CreateMatchResult =
  | {
      success: true;
      message: string;
      data: CreateMatchResponse;
    }
  | {
      success: false;
      message: string;
      status: number;
    };

export type JoinMatchResponse = {
  status: MatchStatus;
  player: Player;
};

export type JoinMatchResult =
  | {
      success: true;
      message: string;
      data: JoinMatchResponse;
    }
  | {
      success: false;
      message: string;
      status: number;
    };

export type CancelMatchResult = {
  success: boolean;
  message: string;
  status: number;
};
