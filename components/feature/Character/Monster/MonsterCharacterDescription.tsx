"use client";

import MonsterMovesetGrid from "@/components/feature/Character/Monster/MonsterMovesetGrid";
import MonsterSizeGrid from "@/components/feature/Character/Monster/MonsterSizeGrid";
import { MonsterCharacterPresentation } from "@/models/character";

interface MonsterCharacterDescriptionProps {
  character: MonsterCharacterPresentation;
}

export default function MonsterCharacterDescription({
  character,
}: MonsterCharacterDescriptionProps) {
  return (
    <ul className="flex flex-col items-start justify-center gap-4">
      <li className="flex flex-col items-start justify-center gap-2">
        <h3 className="text-start font-pixel text-white text-sm">Move Set:</h3>
        <MonsterMovesetGrid moveSet={character.moveSet} />
      </li>
      <li className="flex flex-col items-start justify-center gap-2">
        <h3 className="text-start font-pixel text-white text-sm">Size:</h3>
        <MonsterSizeGrid height={character.height} width={character.width} />
      </li>
    </ul>
  );
}
