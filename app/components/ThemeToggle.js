"use client";
import React, { useContext } from "react";
import { Switch } from "antd";
import { AppContext } from "../context/AppContextProvider";

export default function ThemeToggle() {
  const ctx = useContext(AppContext);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>Dark Mode</div>
      <Switch
        checked={ctx.theme === "dark"}
        onChange={(val) => ctx.setTheme(val ? "dark" : "light")}
      />
    </div>
  );
}
