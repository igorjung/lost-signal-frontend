import cx from "@/helpers/classnameCombination";

interface GameGridCellProps {
  isEnabled?: boolean;
  isCellSelected?: boolean;
  children?: React.ReactNode;
  onSelectCell: () => void;
}

const GameGridCell = ({ isEnabled, isCellSelected, children, onSelectCell }: GameGridCellProps) => {
  return (
    <li
      className={cx(
        "flex items-center justify-center size-16 border-r border-b border-highlight",
        isCellSelected ? "bg-highlight" : !isEnabled ? "bg-black" : "bg-secondary",
        isEnabled ? "cursor-pointer hover:bg-highlight transition-colors" : "cursor-not-allowed",
      )}
      onClick={() => (isEnabled ? onSelectCell() : undefined)}
    >
      {children}
    </li>
  );
};

export default GameGridCell;
