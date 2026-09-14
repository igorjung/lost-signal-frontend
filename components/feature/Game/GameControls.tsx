"use client";

import Button from "@/components/ui/Button";

interface GameControlsProps {
  isEnabled: boolean;
  hasSelectedCell: boolean;
  onFinishTurn: () => void;
  onSurrender: () => void;
}

const GameControls = ({
  isEnabled,
  hasSelectedCell,
  onFinishTurn,
  onSurrender,
}: GameControlsProps) => {
  return (
    <div className="w-full flex flex-col gap-4">
      <Button
        variant="primary"
        className="w-full"
        onClick={onFinishTurn}
        disabled={!isEnabled || !hasSelectedCell}
      >
        Finish Turn
      </Button>
      <Button variant="secondary" className="w-full" onClick={onSurrender}>
        Surrender
      </Button>
    </div>
  );
};

export default GameControls;
