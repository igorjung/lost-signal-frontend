import { useRouter } from "next/navigation";

import Button from "@/components/ui/Button";

interface LobbyErrorProps {
  errorStatus: string;
}

const LobbyError = ({ errorStatus }: LobbyErrorProps) => {
  const router = useRouter();

  const errorMessage = (): string => {
    switch (errorStatus) {
      case "400":
        return "This match has already started.";
      case "409":
        return "This match is already full.";
      default:
        return "An unexpected error occurred.";
    }
  };

  return (
    <>
      <h1 className="font-display text-2xl/7 lg:text-5xl/14 text-primary uppercase tracking-[0.08em]">
        {`${errorMessage}`}
      </h1>
      <p className="text-white mt-6 text-center text-lg/6 lg:text-xl/7">
        You can create a new match by clicking the button below.
      </p>
      <Button
        className="mt-4 w-full max-w-62.5 mt-12"
        variant="primary"
        type="button"
        onClick={() => router.push("/")}
      >
        Create New Match
      </Button>
    </>
  );
};

export default LobbyError;
