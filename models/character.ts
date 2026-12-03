import { PlayerType } from "./player";

interface CharacterBase {
  id: string;
  name: string;
  description: string;
}

export type HeroActionType = "ATTACK" | "FLASHLIGHT";

export interface HeroAction {
  id: string;
  type: HeroActionType;
  rowSize: number;
  colSize: number;
}

export interface HeroCharacterResponse extends CharacterBase {
  action: HeroAction[];
}

export interface MonsterMoveSet {
  id: string;
  rowDirection: number;
  colDirection: number;
  distance: number;
}

export interface MonsterCharacterResponse extends CharacterBase {
  height: number;
  width: number;
  moveSet: MonsterMoveSet[];
}

export type AvailableCharactersResponse = HeroCharacterResponse[] | MonsterCharacterResponse[];

export type HeroCharacterPresentation = HeroCharacterResponse & { type: PlayerType.HERO };
export type MonsterCharacterPresentation = MonsterCharacterResponse & { type: PlayerType.MONSTER };
export type CharacterPresentation = HeroCharacterPresentation | MonsterCharacterPresentation;

export type CharacterCatalog =
  readonly HeroCharacterPresentation[] | readonly MonsterCharacterPresentation[];
