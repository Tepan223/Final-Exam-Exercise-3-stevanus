import React from "react";
import EmployeeTable from "../components/EmployeeTable";

export default async function EmployeesPage() {
  const res = await fetch("https://dummyjson.com/users?limit=100", {
    cache: "no-store",
  });
  const { users = [] } = await res.json();

  const depRes = await fetch("https://dummyjson.com/products/categories", {
    cache: "force-cache",
  });
  let categories = await depRes.json();

  categories = categories.map((c) => (typeof c === "string" ? c : c.name));

  if (!categories.includes("General")) {
    categories.unshift("General");
  }

  users.forEach((u, i) => {
    u.company.department = categories[i % categories.length];
  });

  return (
    <div>
      <h1>Employees</h1>

      <EmployeeTable initialData={users} categories={["All", ...categories]} />
    </div>
  );
}
