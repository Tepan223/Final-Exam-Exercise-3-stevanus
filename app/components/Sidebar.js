"use client";
import React, { useContext } from "react";
import Link from "next/link";
import { Menu, Card, Space } from "antd";
import ThemeToggle from "./ThemeToggle";
import { AppContext } from "../context/AppContextProvider";

export default function Sidebar() {
  const ctx = useContext(AppContext);

  const menuItems = [
    {
      key: "dashboard",
      label: <Link href="/">Dashboard</Link>,
    },
    {
      key: "employees",
      label: <Link href="/employees">Employees</Link>,
    },
  ];

  return (
    <aside
      style={{
        width: 220,
        padding: 16,
        background: ctx.theme === "dark" ? "#001529" : "#fff",
        minHeight: "100vh",
      }}
    >
      <Card size="small" style={{ marginBottom: 16 }}>
        <Space orientation="vertical" size={0}>
          <strong>Employees App</strong>
          <small>{ctx.userName}</small>
        </Space>
      </Card>

      <Menu
        mode="inline"
        defaultSelectedKeys={["dashboard"]}
        items={menuItems}
        style={{ borderRight: 0 }}
      />

      <div style={{ marginTop: 16 }}>
        <ThemeToggle />
      </div>
    </aside>
  );
}
