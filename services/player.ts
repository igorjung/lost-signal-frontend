import { ASSIGN_PLAYER_HERO_ENDPOINT, ASSIGN_PLAYER_MONSTER_ENDPOINT } from "@/constants/endpoint";
import axiosInstance from "@/helpers/axiosInstance";
import handleError from "@/helpers/handleError";
import { AssignCharacterResult, PlayerType, PlayerWithActiveMatch } from "@/models/player";

export async function assignCharacter(
  player: PlayerWithActiveMatch,
  characterId: string,
): Promise<AssignCharacterResult> {
  try {
    const endpoint =
      player.type === PlayerType.HERO
        ? ASSIGN_PLAYER_HERO_ENDPOINT
        : ASSIGN_PLAYER_MONSTER_ENDPOINT;
    const payload =
      player.type === PlayerType.HERO ? { heroId: characterId } : { monsterId: characterId };
    const response = await axiosInstance.patch<unknown>(
      endpoint.replace(":id", encodeURIComponent(player.id)),
      payload,
    );

    return {
      success: true,
      message: "Character assigned successfully",
      status: response.status,
    };
  } catch (error: unknown) {
    const { message, status } = handleError(error);

    return {
      success: false,
      message,
      status,
    };
  }
}
