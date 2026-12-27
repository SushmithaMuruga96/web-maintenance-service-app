import { createContext, useContext, useEffect } from "react";
import { festivals } from "../data/festivals.js";

const FestivalContext = createContext(null);

export function useFestivalTheme() {
  return useContext(FestivalContext);
}

function FestivalTheme({ enabled = true, festival = "christmas", children }) {
  const activeFestival = enabled ? festivals[festival] ?? null : null;

  useEffect(() => {
    document.documentElement.dataset.festival = activeFestival ? festival : "";
  }, [activeFestival, festival]);

  return (
    <FestivalContext.Provider value={activeFestival}>
      {children}
    </FestivalContext.Provider>
  );
}

export default FestivalTheme;
