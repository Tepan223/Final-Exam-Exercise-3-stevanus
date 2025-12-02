"use client";
import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext(null);

export function AppContextProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) setTheme(saved);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  const value = {
    theme,
    setTheme,
    isLoggedIn,
    setIsLoggedIn,
    userName,
    setUserName,
    selectedDepartment,
    setSelectedDepartment,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
