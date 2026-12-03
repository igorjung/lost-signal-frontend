import Image from "next/image";

import MonsterMovesetGrid from "@/components/feature/Character/Monster/MonsterMovesetGrid";
import MonsterSizeGrid from "@/components/feature/Character/Monster/MonsterSizeGrid";
import Button from "@/components/ui/Button";
import cx from "@/helpers/classnameCombination";
import { CharacterPresentation, HeroActionType } from "@/models/character";
import { PlayerType } from "@/models/player";

interface PlayerHUDProps {
  character: CharacterPresentation;
  onSurrender: () => void;
  isSurrendering: boolean;
  onSubmit: () => void;
  isSubmitting: boolean;
  isSubmitEnabled: boolean;
  heroActionType: HeroActionType;
  onSetHeroActionType: (type: HeroActionType) => void;
}

export default function PlayerHUD({
  character,
  onSurrender,
  isSurrendering,
  onSubmit,
  isSubmitting,
  isSubmitEnabled,
  heroActionType,
  onSetHeroActionType,
}: PlayerHUDProps) {
  return (
    <section className="grid w-full grid-cols-[minmax(0,1fr)] items-end gap-4 rounded-xs border-2 border-highlight p-4 sm:grid-cols-[166px_minmax(0,1fr)] lg:min-h-48 lg:gap-5 lg:p-4">
      <div className="mx-auto h-34 w-41.5 overflow-hidden rounded-xs">
        <Image
          src={`/images/characters/${character.type.toLowerCase()}.png`}
          alt={character.name}
          width={400}
          height={400}
          className="w-50 h-auto"
        />
      </div>
      <div className="w-full">
        <h2 className="mb-3 font-pixel text-3xl leading-8 text-white">{character.name}</h2>
        <div className="flex flex-wrap items-end gap-5">
          {character.type === PlayerType.HERO ? (
            <div className="flex gap-3">
              {character.action.map((action) => (
                <button
                  key={action.id}
                  className={cx(
                    "size-25 flex items-center justify-center bg-white disabled:opacity-100",
                    heroActionType === action.type ? "opacity-100" : "opacity-80 cursor-pointer ",
                  )}
                  onClick={() => onSetHeroActionType(action.type)}
                >
                  <Image
                    src={`/icons/game/${action.type === "ATTACK" ? "attack" : "flashlight"}.svg`}
                    alt={action.type === "ATTACK" ? "attack" : "flashlight"}
                    width={45}
                    height={45}
                    className="h-10 w-auto"
                  />
                </button>
              ))}
            </div>
          ) : (
            <dl className="flex max-w-full flex-wrap gap-3 font-pixel text-sm text-white">
              <div>
                <dt className="mb-1">Move Set</dt>
                <dd>
                  <MonsterMovesetGrid moveSet={character.moveSet} />
                </dd>
              </div>
              <div>
                <dt className="mb-1">Size</dt>
                <dd>
                  <MonsterSizeGrid height={character.height} width={character.width} />
                </dd>
              </div>
            </dl>
          )}
          <div className="flex min-w-0 flex-1 basis-40 flex-col gap-2.5 sm:basis-full xl:basis-40">
            <Button variant="danger" onClick={onSurrender} isLoading={isSurrendering}>
              Surrender
            </Button>
            <Button onClick={onSubmit} disabled={!isSubmitEnabled} isLoading={isSubmitting}>
              Submit
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
