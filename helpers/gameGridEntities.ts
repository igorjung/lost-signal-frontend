import { MatchState } from "@/models/match";

export default function gameGridEntities({ grid, player, enemy }: MatchState) {
  return [player, enemy].flatMap((character) => {
    if (!character?.pos) return [];

    const positions = (Array.isArray(character.pos) ? character.pos : [character.pos]).filter(
      (position) =>
        position &&
        Number.isInteger(position.row) &&
        Number.isInteger(position.column) &&
        position.row >= 0 &&
        position.column >= 0 &&
        !!grid[position.row]?.[position.column],
    );
    if (!positions.length) return [];

    const row = Math.min(...positions.map((position) => position.row));
    const column = Math.min(...positions.map((position) => position.column));
    const height = Math.max(...positions.map((position) => position.row)) - row + 1;
    const width = Math.max(...positions.map((position) => position.column)) - column + 1;
    const occupiedCells = new Set(
      positions.map((position) => `${position.row}:${position.column}`),
    );
    const clipPath =
      occupiedCells.size === height * width
        ? undefined
        : `polygon(nonzero, ${positions
            .map((position) => {
              const left = ((position.column - column) / width) * 100;
              const top = ((position.row - row) / height) * 100;
              const right = left + 100 / width;
              const bottom = top + 100 / height;
              return `0% 0%, ${left}% ${top}%, ${right}% ${top}%, ${right}% ${bottom}%, ${left}% ${bottom}%, ${left}% ${top}%, 0% 0%`;
            })
            .join(", ")})`;

    return [{ id: character.id, type: character.type, row, column, height, width, clipPath }];
  });
}
