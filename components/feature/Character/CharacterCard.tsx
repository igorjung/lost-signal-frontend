"use client";

import Image from "next/image";

import HeroCharacterDescription from "@/components/feature/Character/Hero/HeroCharacterDescription";
import MonsterCharacterDescription from "@/components/feature/Character/Monster/MonsterCharacterDescription";
import cx from "@/helpers/classnameCombination";
import {
  CharacterPresentation,
  HeroCharacterPresentation,
  MonsterCharacterPresentation,
} from "@/models/character";
import { PlayerType } from "@/models/player";

interface CharacterCardProps {
  character: CharacterPresentation;
  selected: boolean;
  onSelect: (id: string) => void;
}

export default function CharacterCard({ character, selected, onSelect }: CharacterCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`Select ${character.name}, ${character.type.toLowerCase()}`}
      onClick={() => onSelect(character.id)}
      className={cx(
        "flex flex-col items-center justify-center mx-auto h-120 w-120 max-w-full cursor-pointer rounded-xs border p-4 md:p-6 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-highlight",
        selected ? "border-highlight bg-highlight/5" : "border-highlight/60 bg-background",
      )}
    >
      <span className="font-pixel text-white text-center text-2xl/6 mb-8">{character.name}</span>
      <div className="w-full flex flex-col md:flex-row items-start justify-between">
        <div className="w-full max-w-50 flex flex-col items-center justify-center gap-8">
          <Image
            src={`/images/characters/${character.type.toLowerCase()}.png`}
            alt={character.name}
            width={200}
            height={200}
            className="h-50 w-auto"
          />
          <span className="text-start font-pixel text-white text-sm/3.75 break-words">
            {character.description}
          </span>
        </div>
        {character.type === PlayerType.MONSTER && (
          <MonsterCharacterDescription character={character as MonsterCharacterPresentation} />
        )}
        {character.type === PlayerType.HERO && (
          <HeroCharacterDescription character={character as HeroCharacterPresentation} />
        )}
      </div>
    </button>
  );
}
