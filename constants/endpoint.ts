// Auth
export const REGISTER_ENDPOINT = "/auth/register";
export const LOGIN_ENDPOINT = "/auth/login";

// User
export const UPDATE_USER_ENDPOINT = "/users/:id";
export const UPDATE_USER_PASSWORD_ENDPOINT = "/users/password";

// Player
export const GET_PLAYER_CHARACTERS_ENDPOINT = "/players/matches/:matchId/characters";
export const GET_PLAYER_ACTIVE_MATCH_ENDPOINT = "/players/:id/matches/active";
export const ASSIGN_PLAYER_HERO_ENDPOINT = "/players/:id/hero";
export const ASSIGN_PLAYER_MONSTER_ENDPOINT = "/players/:id/monster";

// Match
export const GET_MATCH_GAME_ENDPOINT = "/matches/:id/game";
export const CREATE_MATCH_ENDPOINT = "/matches";
export const JOIN_MATCH_ENDPOINT = "/matches/:id/join";
export const CANCEL_MATCH_ENDPOINT = "/matches/:id/cancel";

// Socket
export const SOCKET_LOBBY_GATEWAY = "/lobby";
export const SOCKET_GAME_GATEWAY = "/game";
