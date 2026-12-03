import { HeroCharacterResponse, MonsterCharacterResponse } from "./character";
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
export type AssignCharacterResult = {
  success: boolean;
  message: string;
  status: number;
};

export type Monster = Extract<Player, { type: PlayerType.MONSTER }>;

export type PlayerWithUser = Pick<Player, "id" | "type"> & {
  user: User;
  userId: string;
  heroId?: string | null;
  monsterId?: string | null;
  hero?: HeroCharacterResponse | null;
  monster?: MonsterCharacterResponse | null;
  surrendered: boolean;
};

export type PlayerWithActiveMatch = {
  id: string;
  type: PlayerType;
  hero?: {
    id: string;
  };
  monster?: {
    id: string;
  };
  match: {
    id: string;
    status: string;
  };
};

export interface PlayerMatchEvent {
  matchId: string;
  playerId: string;
}

export interface PlayerUserEvent {
  userId: string;
  playerId: string;
}
