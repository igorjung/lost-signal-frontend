"use client";

import { useRouter } from "next/dist/client/components/navigation";
import { useState } from "react";

import Button from "@/components/ui/Button";
import { useModal } from "@/context/ModalContext";
import { createMatch } from "@/services/match";

const CancelledGameModalContent = () => {
  const router = useRouter();
  const { closeModal } = useModal();

  const [isLoading, setIsLoading] = useState(false);

  const handleReturn = async () => {
    closeModal();
    router.push("/");
  };

  const handleCreateGame = async () => {
    setIsLoading(true);

    const res = await createMatch();

    if (res.success) {
      const { matchId } = res.data;
      closeModal();
      router.push(`/lobby/${matchId}`);
    }

    setIsLoading(false);
  };

  return (
    <>
      <h1 className="text-center text-primary text-xl md:text-2xl mb-4 uppercase">
        This Game has ended due to inactivity
      </h1>
      <p className="text-center text-white text-lg md:text-xl">
        You can start a new game or return to the lobby.
      </p>
      <div className="flex justify-center gap-2 mt-6">
        <Button onClick={handleReturn} disabled={isLoading}>
          Return
        </Button>
        <Button onClick={handleCreateGame} isLoading={isLoading} variant="primary">
          Play Again
        </Button>
      </div>
    </>
  );
};

export default CancelledGameModalContent;
