import { HeroAction } from "@/models/character";

interface HeroActionGridProps {
  action: HeroAction;
}

export default function HeroActionGrid({ action }: HeroActionGridProps) {
  const { rowSize, colSize } = action;

  const rows = Math.max(0, Math.floor(rowSize));
  const cols = Math.max(0, Math.floor(colSize));

  if (rows === 0 || cols === 0) return null;

  return (
    <div
      className="grid w-fit gap-1"
      style={{
        gridTemplateColumns: `repeat(${cols}, 32px)`,
        gridTemplateRows: `repeat(${rows}, 32px)`,
      }}
    >
      {Array.from({ length: rows * cols }, (_, index) => (
        <div key={index} className="size-8 border border-danger" />
      ))}
    </div>
  );
}
