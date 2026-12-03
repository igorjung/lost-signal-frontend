interface MonsterSizeGridProps {
  height: number;
  width: number;
}

export default function MonsterSizeGrid({ height, width }: MonsterSizeGridProps) {
  const rows = Math.max(0, Math.floor(height));
  const cols = Math.max(0, Math.floor(width));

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
