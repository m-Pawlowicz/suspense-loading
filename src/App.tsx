import { useState, Suspense, useTransition } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import "./App.css";
import "./AppStyles.css";

const SuspenseFetch = () => {
  const { data } = useSuspenseQuery({
    queryKey: ["data"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      return { message: "Data loaded!" };
    },
  });

  return <div className="suspense-fetch">SuspenseFetch: {data.message}</div>;
};

const TriggerTransition = ({
  onClick,
  isLoading,
}: {
  onClick: () => void;
  isLoading: boolean;
}) => (
  <div className="trigger-container">
    <div className="trigger-content">
      <button onClick={onClick} disabled={isLoading} className="trigger-button">
        {isLoading ? "Loading..." : "Trigger Transition"}
      </button>
      {isLoading && (
        <p className="loading-message">
          The SuspenseFetch component has suspended its execution thus this
          branch IS NOT UNMOUNTED until it SuspenseFetch resolves
        </p>
      )}
    </div>
  </div>
);

function App() {
  const [idx, setIdx] = useState(0);
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(() => setIdx(1));
  };

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {idx === 0 && (
        <TriggerTransition onClick={handleClick} isLoading={isPending} />
      )}
      {idx === 1 && <SuspenseFetch />}
    </Suspense>
  );
}

export default App;
