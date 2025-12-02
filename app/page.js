import React from "react";
import { Card } from "antd";
import DepartmentList from "./components/DepartmentList";
import RandomEmployeeCard from "./components/RandomEmployeeCard";

async function fetchTotalEmployees() {
  const res = await fetch("https://dummyjson.com/users?limit=0", {
    cache: "no-store",
  });
  const data = await res.json();
  return data.total || 0;
}

async function fetchDepartments() {
  const res = await fetch("https://dummyjson.com/products/categories", {
    cache: "force-cache",
  });
  return res.json();
}

export default async function DashboardPage() {
  const total = await fetchTotalEmployees();
  const departments = await fetchDepartments();

  return (
    <div>
      <h1>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}
      >
        <Card title="Total Employees">
          <div style={{ fontSize: 28, fontWeight: 700 }}>{total}</div>
        </Card>

        <Card title="Departments">
          <DepartmentList departments={departments} />
        </Card>

        <Card title="Employee of the Day">
          <RandomEmployeeCard />
        </Card>
      </div>
    </div>
  );
}
