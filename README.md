# Last Signal Frontend

A real-time, two-player Battleship-style game frontend built with **Next.js**, **React**, **TypeScript**, **Socket.IO**, **Axios**, **React Hook Form**, and **Tailwind CSS**.

The application provides authentication, match creation and joining, a real-time lobby, the game board, turn-based game actions, player information, game-ending flows, profile management, password management, toast notifications, and modal dialogs.

---

## Game Overview

**Last Signal** is a real-time, asymmetric, two-player strategy game inspired by the classic Battleship concept, but with a different gameplay dynamic: instead of two players attacking each other's fleets, one player takes the role of a **Hero** while the other becomes a **Monster**.

The match takes place on a **10×10 board**, and each player has a different objective and set of actions.

### Hero vs. Monster

At the beginning of a match, one of the two players is randomly assigned as the Monster. The other player becomes the Hero.

This creates an asymmetric gameplay experience where each player must follow a different strategy:

| Player      | Objective                           | Main Action |
| ----------- | ----------------------------------- | ----------- |
| **Hero**    | Find and hit the Monster            | Attack      |
| **Monster** | Reach the opposite end of the board | Move        |

### Hero

The Hero's objective is to locate the Monster and successfully attack its position.

On the Hero's turn, the player selects a cell on the board and performs an attack.

If the attack hits the Monster, the Hero immediately wins the match.

### Monster

The Monster starts at the top of the board and must reach the opposite side to win.

The Monster movement is limited to **one cell per turn**.

The Monster can therefore move:

```text
UP
DOWN
LEFT
RIGHT
```

while respecting the board boundaries and previously affected cells.

If the Monster reaches the final row of the board, the Monster wins.

### Positioning Phase

Before regular movement begins, the Monster must choose its initial position.

The Monster selects a column on the first row of the board:

```text
+---+---+---+---+---+---+---+---+---+---+
|   | M |   |   |   |   |   |   |   |   |  <- Monster starts here
+---+---+---+---+---+---+---+---+---+---+
|   |   |   |   |   |   |   |   |   |   |
+---+---+---+---+---+---+---+---+---+---+
|   |   |   |   |   |   |   |   |   |   |
+---+---+---+---+---+---+---+---+---+---+
                 ...
+---+---+---+---+---+---+---+---+---+---+
|   |   |   |   |   |   |   |   |   |   |  <- Goal
+---+---+---+---+---+---+---+---+---+---+
```

After positioning, the Hero and Monster alternate turns until one of the victory conditions is reached.

### Surrender

Either player can surrender at any point during the match.

When a player surrenders:

```text
Surrendering player
        |
        v
Opponent becomes winner
        |
        v
Match -> FINISHED
```
### Match Lifecycle

A match follows the lifecycle:

```text
WAITING
   |
   | Two players join
   v
PLAYING
   |
   +-------------------+
   |                   |
   | Hero hits Monster  | Monster reaches goal
   |                   |
   v                   v
FINISHED            FINISHED
   ^
   |
   | Surrender
   |
   +-------------------+

PLAYING
   |
   | Inactivity timeout
   v
CANCELLED
```
### Win Conditions

There are three ways for a match to reach its final state:

1. **Hero wins** — the Hero successfully attacks the Monster.
2. **Monster wins** — the Monster reaches the opposite end of the board.
3. **Opponent wins** — a player surrenders.

A fourth lifecycle outcome is possible when neither player finishes the game:

4. **Match cancelled** — the match exceeds the configured inactivity timeout.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Application Flow](#application-flow)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Authentication](#authentication)
- [HTTP API Integration](#http-api-integration)
- [Real-Time Communication](#real-time-communication)
- [Lobby Flow](#lobby-flow)
- [Game Flow](#game-flow)
- [Game State and Player Visibility](#game-state-and-player-visibility)
- [Game Rules Reflected by the Frontend](#game-rules-reflected-by-the-frontend)
- [UI and State Management](#ui-and-state-management)
- [Models and Types](#models-and-types)
- [Environment Configuration](#environment-configuration)
- [Running the Project](#running-the-project)
- [Code Quality](#code-quality)
- [Error Handling](#error-handling)
- [Important Implementation Details](#important-implementation-details)
- [Backend Contract](#backend-contract)
- [Troubleshooting](#troubleshooting)

---

## Overview

The frontend is organized around the application's main domains:

1. **Authentication**
   - Sign in
   - Sign up
   - Persist authentication data locally
   - Sign out
   - Update profile
   - Update password

2. **Lobby**
   - Create a match
   - Join a match
   - Connect players to a Socket.IO lobby
   - Display the current number of players
   - Automatically navigate players to the game when the match starts
   - Copy the match URL for invitation

3. **Game**
   - Connect to a dedicated game Socket.IO namespace
   - Retrieve the current private game state
   - Select board cells
   - Attack
   - Position the monster
   - Move the monster
   - Surrender
   - React to match completion and cancellation events

The frontend deliberately separates **HTTP communication** from **real-time communication**:

```text
HTTP
 ├── Authentication
 ├── User management
 ├── Match creation
 ├── Match joining
 ├── Active-match lookup
 └── Initial game metadata

Socket.IO
 ├── Lobby synchronization
 └── In-game actions and state updates
```

---

## Features

### Authentication

- User registration
- User login
- JWT-based authentication
- Authentication persistence through `localStorage`
- Automatic `Authorization: Bearer <token>` header injection
- Logout
- Local user data synchronization

### Match Management

- Create a new match
- Join an existing match through a match ID
- Prevent the user from starting a new match when an active match is returned by the backend
- Resume an existing match
- Wait for the required number of players

### Real-Time Lobby

- Lobby Socket.IO namespace
- Player join notifications
- Player leave notifications
- Current player list synchronization
- Automatic transition to the game when the backend announces that the match has started

### Gameplay

- Hero attack action
- Monster positioning
- Monster movement
- Surrender
- Turn validation on the client
- Private player game state
- Board cell selection
- End-game modal
- Cancelled-game modal

### User Experience

- Loading states
- Toast notifications
- Reusable buttons and inputs
- Reusable modal infrastructure
- Responsive layouts
- Custom fonts
- Tailwind-based styling

---

## Application Flow

The high-level user journey is:

```text
Sign In / Sign Up
       |
       v
     Home
       |
       +----------------------+
       |                      |
       v                      v
Active Match?             Create Match
       |                      |
       |                      v
       |                    Lobby
       |                      |
       +----------------------+
              |
              v
          Join Match
              |
              v
       Wait for Player
              |
              v
        Match Started
              |
              v
             Game
              |
       +------+------+
       |      |      |
     Attack  Move  Surrender
       |      |      |
       +------+------+
              |
              v
        Match Finished
```

---

# Architecture

## Next.js App Router

The project uses the Next.js App Router structure:

```text
app/
├── (auth)/
│   ├── layout.tsx
│   ├── signin/
│   │   └── page.tsx
│   └── signup/
│       └── page.tsx
│
├── (main)/
│   ├── layout.tsx
│   ├── page.tsx
│   │
│   ├── lobby/
│   │   ├── layout.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   │
│   ├── game/
│   │   ├── layout.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   │
│   └── settings/
│       ├── layout.tsx
│       ├── profile/
│       │   └── page.tsx
│       └── security/
│           └── page.tsx
│
├── layout.tsx
└── providers.tsx
```

Route groups are used to separate authentication pages from authenticated/main application pages without changing the URL structure.

---

## Context Architecture

Global application state is provided through React Context:

```text
AppProviders
├── ToastProvider
├── ModalProvider
└── AuthProvider
```

Socket providers are scoped to the areas where they are needed:

```text
LobbyLayout
└── LobbySocketProvider

GameLayout
└── GameSocketProvider
```

This keeps lobby and game socket concerns isolated.

---

# Project Structure

```text
frontend/
├── app/
│   ├── (auth)/
│   └── (main)/
│
├── components/
│   ├── feature/
│   │   ├── Game/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── LobbyError.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Loading.tsx
│       ├── Modal.tsx
│       └── Toast.tsx
│
├── constants/
│   ├── endpoint.ts
│   ├── error.ts
│   ├── game.ts
│   └── localStorage.ts
│
├── context/
│   ├── AuthContext.tsx
│   ├── GameSocketContext.tsx
│   ├── LobbySocketContext.tsx
│   ├── ModalContext.tsx
│   └── ToastContext.tsx
│
├── helpers/
│   ├── axiosInstance.ts
│   ├── getAuthData.ts
│   ├── handleError.ts
│   ├── mapCellToMoveDirection.ts
│   └── socket/
│       ├── gameSocket.ts
│       ├── handleSocket.ts
│       └── lobbySocket.ts
│
├── hooks/
│   ├── useApi.ts
│   ├── useGame.ts
│   └── useLobby.ts
│
├── models/
│   ├── auth.ts
│   ├── grid.ts
│   ├── match.ts
│   ├── player.ts
│   └── user.ts
│
├── services/
│   ├── auth.ts
│   ├── match.ts
│   └── user.ts
│
├── styles/
│   └── globals.css
│
├── public/
│   ├── icons/
│   └── images/
│
├── eslint.config.mjs
├── prettier.config.mjs
└── postcss.config.mjs
```

---

# Authentication

Authentication is managed by `AuthContext`.

## Authentication State

The context exposes:

```ts
interface AuthContextProps {
  userIsLoggedIn: boolean;
  user?: User;
  loading: boolean;
  signOut: () => void;
  signIn: (accessToken: string, userData: User) => void;
  updateLocalUser: (user: User) => void;
}
```

## Persistence

Authentication data is stored in `localStorage` under the key defined by:

```ts
AUTH_KEY
```

The stored object contains:

```ts
{
  accessToken: string;
  user: User;
}
```

When the application starts, `AuthProvider` reads this information and restores the authenticated user.

## HTTP Authentication

The Axios instance automatically reads the locally stored token and adds:

```http
Authorization: Bearer <access-token>
```

to outgoing API requests.

---

# HTTP API Integration

All HTTP requests are centralized through:

```text
services/
```

and use the configured Axios instance.

## Authentication Endpoints

```text
POST /auth/register
POST /auth/login
```

## User Endpoints

```text
PUT   /users/:id
PATCH /users/password
```

## Player Endpoints

```text
GET /players/:id/matches/active
```

## Match Endpoints

```text
GET  /matches/:id/game
POST /matches
POST /matches/:id/join
```

The actual backend base URL is provided through:

```text
NEXT_PUBLIC_API_URL
```

---

# Real-Time Communication

The application uses Socket.IO with two separate namespaces.

```text
/lobby
/game
```

## Lobby Socket

The lobby socket is created through:

```text
helpers/socket/lobbySocket.ts
```

and provided through:

```text
LobbySocketProvider
```

Its primary responsibilities are:

- Joining the lobby room
- Receiving the current player list
- Detecting players joining
- Detecting players leaving
- Detecting when the match starts

The lobby hook subscribes to:

```text
matchPlayers
playerJoined
playerLeft
matchStarted
```

The client emits:

```text
joinMatch
```

with:

```ts
{
  matchId: string;
}
```

---

## Game Socket

The game socket is created through:

```text
helpers/socket/gameSocket.ts
```

and provided through:

```text
GameSocketProvider
```

The game hook communicates through events such as:

```text
getGameState
gameReady
matchUpdated
matchFinished
matchCancelled
```

Client actions include:

```text
position
attack
move
surrender
```

The socket is initialized with the JWT token and the current match ID:

```ts
auth: {
  token: accessToken,
  matchId,
}
```

---

# Lobby Flow

The lobby page is located at:

```text
app/(main)/lobby/[id]/page.tsx
```

When the page loads:

1. The match ID is read from the route.
2. The frontend calls `joinMatch(matchId)`.
3. If the match is still waiting:
   - The returned player is stored locally.
   - The lobby socket is enabled.
4. The lobby socket joins the match room.
5. Player changes are received in real time.
6. When `matchStarted` is received, the user is redirected to:

```text
/game/:matchId
```

If the backend reports that the match is already playing, the user is redirected directly to the game.

---

# Game Flow

The game page is located at:

```text
app/(main)/game/[id]/page.tsx
```

The page retrieves match metadata using:

```text
GET /matches/:id/game
```

This response contains:

```ts
{
  match: {
    id: string;
    status: string;
  };
  players: PlayerWithUser[];
}
```

The game-specific real-time state is handled by `useGame`.

## Initial State

When the socket receives:

```text
gameReady
```

the frontend requests:

```text
getGameState
```

The server responds with the current player's game state.

## State Updates

When:

```text
matchUpdated
```

is received, the current `MatchState` is replaced.

This allows both players to receive updates while preserving the server's responsibility for determining what information is visible to each player.

---

# Game State and Player Visibility

The frontend's `MatchState` is intentionally player-oriented:

```ts
export interface MatchState {
  currentTurnPlayerId: string;
  grid: Cell[][];
  player: Player;
  round: number;
}
```

The state includes the current player's representation rather than exposing a complete server-side match state.

This is important because the monster's position is private game information.

The frontend should therefore treat the server as the authority for redaction and visibility.

## Important Security Principle

The frontend must never be considered a security boundary.

Even though the UI only renders the information returned by the backend, the backend must independently ensure that:

- A hero cannot receive the monster's position.
- A player cannot perform another player's actions.
- A player cannot bypass turn restrictions.
- A player cannot invoke unauthorized game actions.
- A player cannot modify match state directly.

---

# Game Rules Reflected by the Frontend

The frontend recognizes two player types:

```ts
enum PlayerType {
  MONSTER = "MONSTER",
  HERO = "HERO",
}
```

## Hero

The hero performs attacks.

When the current player is a hero, finishing a turn sends:

```text
attack
```

with:

```ts
{
  row: number;
  column: number;
}
```

## Monster

The monster performs movement.

During the initial positioning round, selecting a cell sends:

```text
position
```

with:

```ts
{
  column: number;
}
```

During later rounds, the selected destination is converted into a movement direction:

```text
UP
DOWN
LEFT
RIGHT
```

and sent through:

```text
move
```

with:

```ts
{
  direction: MoveDirection;
}
```

## Surrender

Any player can surrender through:

```text
surrender
```

The backend determines the resulting winner and broadcasts the appropriate game-ending event.

---

# Turn Handling

The frontend derives whether it is the player's turn using:

```ts
matchState?.currentTurnPlayerId === matchState?.player.id
```

This value controls whether board interaction and the "Finish Turn" action are enabled.

The frontend also determines which action should be performed when the user finishes a turn:

```text
Hero
  -> Attack

Monster + round 0
  -> Position

Monster + positioned
  -> Move
```

The helper:

```text
helpers/mapCellToMoveDirection.ts
```

translates a selected board cell into a movement direction.

The backend must still validate all of these rules independently.

---

# UI and State Management

## UI Components

Reusable UI primitives include:

### Button

```text
components/ui/Button.tsx
```

Supports different variants and loading/disabled states.

### Input

```text
components/ui/Input.tsx
```

Used by authentication and settings forms.

### Loading

```text
components/ui/Loading.tsx
```

Provides loading indicators such as:

- Spinner
- Loading dots

### Modal

```text
components/ui/Modal.tsx
```

Used for game-ending and cancellation dialogs.

### Toast

```text
components/ui/Toast.tsx
```

Used for success and error feedback.

---

# Forms

Forms use **React Hook Form**.

This is used by:

- Sign in
- Sign up
- Profile update
- Password update

Validation is performed on the client before requests are submitted.

Examples of validation rules include:

- Required fields
- Minimum and maximum name length
- E-mail format
- Password length
- Password complexity
- Password confirmation
- Preventing the new password from matching the old password

Client-side validation improves user experience but does not replace backend validation.

---

# Models and Types

The project uses TypeScript models to represent backend contracts.

## Match Status

```ts
enum MatchStatus {
  WAITING = "WAITING",
  PLAYING = "PLAYING",
  FINISHED = "FINISHED",
  CANCELLED = "CANCELLED",
}
```

## Movement Direction

```ts
enum MoveDirection {
  UP = "UP",
  DOWN = "DOWN",
  LEFT = "LEFT",
  RIGHT = "RIGHT",
}
```

## Player Types

```ts
enum PlayerType {
  MONSTER = "MONSTER",
  HERO = "HERO",
}
```

The `Player` type is a discriminated union:

```ts
type Player =
  | {
      type: PlayerType.HERO;
      id: string;
    }
  | {
      type: PlayerType.MONSTER;
      id: string;
      pos: PlayerPosition;
    };
```

This lets TypeScript understand that a monster has a position while a hero does not.

---

# Constants

Important application constants are centralized under:

```text
constants/
```

## Minimum Players

```ts
MIN_PLAYERS = 2
```

## API Endpoints

All REST endpoints are defined in:

```text
constants/endpoint.ts
```

## Local Storage

Authentication storage keys are defined in:

```text
constants/localStorage.ts
```

This avoids scattering endpoint strings and storage keys throughout the application.

---

# Environment Configuration

The frontend expects the following environment variable:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Replace the value with the URL of the running backend.

For example:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

The value is used for both:

### REST API

```ts
axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
```

### Socket.IO

```ts
io(`${process.env.NEXT_PUBLIC_API_URL}${gateway}`)
```

Because the variable starts with `NEXT_PUBLIC_`, it is exposed to browser-side code. Do **not** put private secrets in this variable.

---

# Running the Project

The provided archive does not contain `package.json`, so the exact package manager and scripts cannot be verified from the source.

For a normal Next.js project, the expected workflow is:

## 1. Install dependencies

Use the package manager configured by the project's `package.json`.

Typical commands are:

```bash
npm install
```

or:

```bash
yarn
```

or:

```bash
pnpm install
```

## 2. Configure the environment

Create an environment file appropriate for the project and configure:

```env
NEXT_PUBLIC_API_URL=<backend-url>
```

## 3. Start the development server

The exact script must be taken from `package.json`.

A conventional Next.js command is:

```bash
npm run dev
```

## 4. Open the application

The default Next.js development address is commonly:

```text
http://localhost:3000
```

The actual port depends on the project's configuration.

---

# Code Quality

The project includes dedicated configuration files for:

```text
eslint.config.mjs
prettier.config.mjs
postcss.config.mjs
```

Code should follow the project's ESLint and Prettier configuration.

Before submitting changes, verify that:

- TypeScript types remain correct.
- React hook dependencies are handled intentionally.
- Formatting follows Prettier.
- ESLint violations are not introduced.
- Socket event listeners are cleaned up.
- API errors are handled consistently.
- Backend contracts remain synchronized with frontend models.

---

# Error Handling

HTTP service functions use a common error-handling utility:

```text
helpers/handleError.ts
```

The service layer generally returns a discriminated result:

```ts
{
  success: true,
  message: string,
  data: ...
}
```

or:

```ts
{
  success: false,
  message: string,
  status: number
}
```

This lets pages handle success and failure without repeating Axios error parsing logic.

For example:

```text
Service
  |
  +-- success -> update UI / redirect / toast
  |
  +-- failure -> display error / set form error
```

---

# Important Implementation Details

## Socket Lifecycle

The socket providers call `connect()` when a socket exists and is not already connected.

Socket event listeners are registered inside hooks and removed in cleanup functions.

This is particularly important with React development behavior and route transitions.

---

## Lobby Socket vs Game Socket

The application intentionally separates:

```text
Lobby Socket
```

from:

```text
Game Socket
```

The lobby socket is responsible for synchronization before the game begins.

The game socket is responsible for actions and state after entering the game.

This separation reduces the amount of unrelated state handled by each socket connection.

---

## HTTP vs Socket Responsibilities

HTTP is currently used for operations that are request/response oriented:

```text
Authentication
Profile management
Password management
Match creation
Match joining
Game metadata
Active-match lookup
```

Socket.IO is used for real-time operations:

```text
Lobby updates
Player presence
Game actions
Game state updates
Game completion
Game cancellation
```

This division is a useful architectural boundary.

---

## Active Match Detection

The home page requests:

```text
GET /players/:id/matches/active
```

If an active match exists, the UI presents:

```text
Return to your game
```

instead of:

```text
Start New Game
```

This assumes the backend guarantees that the returned match represents the user's current active match.

The backend should remain responsible for enforcing the business rule that a user cannot create multiple simultaneous active matches.

---

# Backend Contract

The frontend expects a backend capable of providing the following REST API.

## Authentication

```text
POST /auth/register
POST /auth/login
```

Expected successful authentication responses contain:

```ts
{
  token: string;
  user: User;
}
```

## User

```text
PUT /users/:id
PATCH /users/password
```

## Active Match

```text
GET /players/:id/matches/active
```

Expected data resembles:

```ts
{
  id: string;
  match: {
    id: string;
    status: string;
  };
}
```

## Match

```text
POST /matches
POST /matches/:id/join
GET /matches/:id/game
```

Creating a match returns:

```ts
{
  matchId: string;
  playerId: string;
}
```

Joining a match returns:

```ts
{
  status: MatchStatus;
  player: Player;
}
```

---

# Socket Event Contract

## Lobby

### Client -> Server

```text
joinMatch
```

Payload:

```ts
{
  matchId: string;
}
```

### Server -> Client

```text
matchPlayers
playerJoined
playerLeft
matchStarted
```

---

## Game

### Client -> Server

```text
getGameState
position
attack
move
surrender
```

### Server -> Client

```text
gameReady
matchUpdated
matchFinished
matchCancelled
```

---

# Troubleshooting

## The frontend cannot connect to the backend

Check:

```env
NEXT_PUBLIC_API_URL=<correct-backend-url>
```

Then verify that the backend is reachable.

Also verify that the backend allows the frontend origin through its CORS configuration.

---

## Authentication works through HTTP but sockets fail

The Socket.IO connection receives authentication through:

```ts
auth: {
  token: accessToken,
  matchId,
}
```

Check that:

1. A valid token exists in local storage.
2. `NEXT_PUBLIC_API_URL` is correct.
3. The `/lobby` or `/game` namespace exists on the backend.
4. The backend Socket.IO authentication guard accepts the same token format.
5. The match ID is available when connecting to the game socket.

---

## The game state is undefined

Check the sequence:

```text
GameSocketProvider
      |
      v
socket connected
      |
      v
gameReady
      |
      v
getGameState
      |
      v
MatchState returned
      |
      v
setMatchState
```

The game page should not render the board until both the HTTP game metadata and the private socket game state are available.

---

## Both players can see private information

This must be fixed on the backend.

The server should generate a player-specific representation of the game state.

Do not solve private-state security only by hiding elements in React.

---

## The lobby receives duplicate player entries

The lobby page already guards against duplicate player IDs:

```ts
if (current.includes(playerId)) return current;
```

However, duplicate backend events or duplicate player records should still be investigated at the source.

The backend should enforce uniqueness for the relationship between a user and a match where appropriate.

---

# Design Principles

The frontend follows several useful architectural principles:

### Separation of concerns

```text
Pages
  -> UI orchestration

Hooks
  -> React state + interaction logic

Contexts
  -> Shared application/socket state

Services
  -> HTTP API calls

Helpers
  -> Reusable infrastructure and transformations

Models
  -> TypeScript contracts

Components
  -> Presentation
```

### Server authority

The frontend controls presentation and user interaction, while the backend remains authoritative over:

- Authentication
- Match membership
- Turn order
- Game rules
- Player roles
- Valid moves
- Victory conditions
- Private information
- Match lifecycle

### Real-time synchronization

Socket.IO is used where immediate synchronization between players is required.

---


# Summary

This frontend is a real-time multiplayer game client centered around a clear separation between:

```text
Authentication
      |
      v
HTTP API
      |
      +------------------+
      |                  |
      v                  v
    Lobby            Match/Game
      |                  |
      v                  v
Lobby Socket         Game Socket
      |                  |
      +--------+---------+
               |
               v
          React UI
```

The main architectural strengths are:

- TypeScript domain models
- App Router organization
- Reusable UI components
- Dedicated service layer
- Dedicated hooks for lobby and game behavior
- Separate lobby and game socket contexts
- Centralized authentication
- Centralized error handling
- Player-specific game state representation
- Clear separation between REST and real-time communication

The most important architectural rule to preserve is that **the backend remains authoritative for multiplayer state and security**, while the frontend is responsible for rendering the appropriate state and providing a responsive user experience.
