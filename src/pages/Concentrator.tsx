import { useState } from "react";
import C_SplashScreen from "@/components/C_SplashScreen";
import ConcentratorHome from "./ConcentratorHome";

const Concentrator = () => {
  const [showSplash, setShowSplash] = useState(true);

  const handleComplete = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <C_SplashScreen onComplete={handleComplete} />;
  }

  return <ConcentratorHome />;
};

export default Concentrator;
