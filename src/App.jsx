import React, { useEffect, useState } from "react";
import AutoLoader from "./AutoLoader";
import AuthPage from "./pages/AuthPage";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalDuration = 4000; // 4 seconds to match CSS
    const start = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / totalDuration) * 100);

      setProgress(pct);

      if (elapsed >= totalDuration) {
        setIsLoading(false);
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {isLoading && <AutoLoader progress={progress} />}

      {!isLoading && (
        <div className="min-h-screen bg-white">
          <AuthPage />
        </div>
      )}
    </div>
  );
};

export default App;