import Image from "next/image";

import cx from "@/helpers/classnameCombination";
import { PlayerWithUser } from "@/models/player";

interface GamePlayerCardProps {
  player: PlayerWithUser;
  enabled?: boolean;
}

const GamePlayerCard = ({ player, enabled }: GamePlayerCardProps) => {
  return (
    <li
      className={cx(
        "w-full bg-secondary flex p-2 gap-4 rounded-lg",
        enabled ? "opacity-100" : "opacity-50",
      )}
    >
      <Image
        src={`/images/${player.type.toLowerCase()}.webp`}
        alt={player.type}
        width={80}
        height={80}
        className="size-20 object-cover rounded-xs"
      />
      <div className="w-full flex flex-col text-start py-2 gap-1">
        <h2 className="w-30 text-xl/5 lg:text-2xl/6 text-gray truncate uppercase">
          {player.user.name}
        </h2>
        <span className="text-sm text-primary capitalize">{player.type}</span>
      </div>
    </li>
  );
};

export default GamePlayerCard;
