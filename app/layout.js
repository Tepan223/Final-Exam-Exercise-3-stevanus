"use client";
import React from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { AppContextProvider } from "./context/AppContextProvider";
import Sidebar from "./components/Sidebar";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppContextProvider>
          <LayoutShell>{children}</LayoutShell>
        </AppContextProvider>
      </body>
    </html>
  );
}

function LayoutShell({ children }) {
  const { useContext } = React;
  const { AppContext } = require("./context/AppContextProvider");
  const ctx = useContext(AppContext);

  const isDark = ctx.theme === "dark";

  const antdThemeConfig = {
    algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
  };

  return (
    <ConfigProvider theme={antdThemeConfig}>
      <div className={`app-shell ${ctx.theme}`}>
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </ConfigProvider>
  );
}
