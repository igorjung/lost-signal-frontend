import { User } from "./user";

export enum PlayerType {
  MONSTER = "MONSTER",
  HERO = "HERO",
}

export interface PlayerPosition {
  row: number;
  column: number;
}

export type Player =
  | {
      type: PlayerType.HERO;
      id: string;
    }
  | {
      type: PlayerType.MONSTER;
      id: string;
      pos: PlayerPosition;
    };
export type Hero = Extract<Player, { type: PlayerType.HERO }>;
export type Monster = Extract<Player, { type: PlayerType.MONSTER }>;

export type PlayerWithUser = Player & {
  user: User;
};

export interface PlayerMatchEvent {
  matchId: string;
  playerId: string;
}

export interface PlayerUserEvent {
  userId: string;
  playerId: string;
}

export interface PlayerWithActiveMatch {
  id: string;
  match: {
    id: string;
    status: string;
  };
}
