import React, { createContext, useContext, useEffect, useState } from "react";

const ModeContext = createContext(null);

export const MODES = {
  SERVICES: "services",
  HIRING: "hiring",
};

export function ModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    if (typeof window === "undefined") return MODES.SERVICES;
    return window.localStorage.getItem("gs_mode") || MODES.SERVICES;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("gs_mode", mode);
    }
  }, [mode]);

  const value = {
    mode,
    setMode,
    isHiring: mode === MODES.HIRING,
    isServices: mode === MODES.SERVICES,
    toggleMode: () =>
      setMode((m) => (m === MODES.HIRING ? MODES.SERVICES : MODES.HIRING)),
  };

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within ModeProvider");
  return ctx;
}
