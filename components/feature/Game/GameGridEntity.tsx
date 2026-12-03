import Image from "next/image";

import { Cell, Entity } from "@/models/grid";
import { PlayerType, PlayerWithUser } from "@/models/player";

interface GameGridEntityProps {
  entity: Entity;
  players: PlayerWithUser[];
  grid: Cell[][];
}

export default function GameGridEntity({ grid, players, entity }: GameGridEntityProps) {
  const { row, column, height, width, clipPath } = entity;
  const player = players.find((player) => player.id === entity.id && player.type === entity.type);
  const character = entity.type === PlayerType.HERO ? player?.hero : player?.monster;
  const columns = grid[0]?.length ?? 0;

  if (!character) return null;

  return (
    <div
      className="absolute flex items-center justify-center cursor-not-allowed"
      style={{
        clipPath,
        top: `${(row / grid.length) * 100}%`,
        left: `${(column / columns) * 100}%`,
        height: `${(height / grid.length) * 100}%`,
        width: `${(width / columns) * 100}%`,
      }}
    >
      <Image
        src={`/images/characters/${entity.type.toLowerCase()}.png`}
        alt={`${character.name}, row ${row + 1}, column ${column + 1}`}
        width={entity.type === PlayerType.HERO ? 400 : 736}
        height={entity.type === PlayerType.HERO ? 400 : 736}
        className={`w-full max-w-none shrink-0 [image-rendering:pixelated] ${height > 1 || width > 1 ? "h-full" : "h-auto"}`}
        style={{ width: entity.type === PlayerType.MONSTER ? "114%" : "88%" }}
      />
    </div>
  );
}
