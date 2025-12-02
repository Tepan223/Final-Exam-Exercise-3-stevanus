"use client";
import React from "react";
import { Avatar } from "antd";

export default function RandomEmployeeCard() {
  const [employee, setEmployee] = React.useState(null);

  React.useEffect(() => {
    let cancelled = false;

    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((d) => {
        if (cancelled) return;
        const list = d.users || [];
        const pick = list[Math.floor(Math.random() * list.length)];
        setEmployee(pick);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!employee) return <div>Loading...</div>;

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Avatar src={employee.image} />
      <div>
        <div style={{ fontWeight: 700 }}>
          {employee.firstName} {employee.lastName}
        </div>
        <div style={{ fontSize: 12 }}>{employee.company?.name}</div>
      </div>
    </div>
  );
}
