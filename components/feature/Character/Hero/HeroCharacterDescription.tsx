"use client";

import HeroActionGrid from "@/components/feature/Character/Hero/HeroActionGrid";
import { HeroCharacterPresentation } from "@/models/character";

interface HeroCharacterDescriptionProps {
  character: HeroCharacterPresentation;
}

export default function HeroCharacterDescription({ character }: HeroCharacterDescriptionProps) {
  return (
    <ul className="flex flex-col items-start justify-center gap-4">
      {character.action.map((action, index) => (
        <li key={index} className="flex flex-col items-start justify-center gap-2">
          <h3 className="text-start font-pixel text-white text-sm capitalize">
            {action.type.toLowerCase()}:
          </h3>
          <HeroActionGrid action={action} />
        </li>
      ))}
    </ul>
  );
}
