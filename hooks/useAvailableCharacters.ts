import { GET_PLAYER_CHARACTERS_ENDPOINT } from "@/constants/endpoint";
import { GENERIC_ERROR_MESSAGE } from "@/constants/error";
import useApi from "@/hooks/useApi";
import {
  AvailableCharactersResponse,
  CharacterCatalog,
  HeroCharacterPresentation,
  HeroCharacterResponse,
  MonsterCharacterPresentation,
  MonsterCharacterResponse,
} from "@/models/character";
import { PlayerType } from "@/models/player";

interface UseAvailableCharactersProps {
  matchId: string;
}

function useAvailableCharacters({ matchId }: UseAvailableCharactersProps) {
  const { data, loading, error } = useApi<AvailableCharactersResponse>({
    url: GET_PLAYER_CHARACTERS_ENDPOINT.replace(":matchId", encodeURIComponent(matchId)),
    options: {},
  });

  let characters: CharacterCatalog = [];
  let catalogError: Error | null = null;

  if (data) {
    if (data.every((character): character is HeroCharacterResponse => "action" in character)) {
      characters = data.map((character): HeroCharacterPresentation => ({
        ...character,
        type: PlayerType.HERO,
      }));
    } else if (
      data.every((character): character is MonsterCharacterResponse => "moveSet" in character)
    ) {
      characters = data.map((character): MonsterCharacterPresentation => ({
        ...character,
        type: PlayerType.MONSTER,
      }));
    } else {
      catalogError = new Error(GENERIC_ERROR_MESSAGE);
    }
  }

  return { data: characters, loading, error: error ?? catalogError };
}

export default useAvailableCharacters;
