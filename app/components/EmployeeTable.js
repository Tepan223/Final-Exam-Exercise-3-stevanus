"use client";
import React, { useState, useMemo, useContext, useEffect } from "react";
import { Table, Input, Select, Card, Space, Avatar } from "antd";
import Link from "next/link";
import { AppContext } from "../context/AppContextProvider";

export default function EmployeeTable({ initialData = [], categories = [] }) {
  const ctx = useContext(AppContext);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(ctx.selectedDepartment || "All");

  useEffect(() => {
    setDepartment(ctx.selectedDepartment || "All");
  }, [ctx.selectedDepartment]);

  const filtered = useMemo(() => {
    return initialData.filter((u) => {
      const fullName = `${u.firstName} ${u.lastName}`.toLowerCase();
      const matchesSearch = fullName.includes(search.toLowerCase());

      const userDept = u.company?.department || "General";
      const matchesDept = department === "All" || department === userDept;

      return matchesSearch && matchesDept;
    });
  }, [initialData, search, department]);

  const columns = [
    {
      title: "Name",
      key: "name",
      render: (_, r) => (
        <Space>
          <Avatar src={r.image} />
          <span>
            {r.firstName} {r.lastName}
          </span>
        </Space>
      ),
    },
    { title: "Email", dataIndex: "email" },
    {
      title: "Company",
      render: (_, r) => r.company?.name || "-",
    },
    {
      title: "Department",
      render: (_, r) => r.company?.department || "General",
    },
    {
      title: "Action",
      render: (_, r) => <Link href={`/employees/${r.id}`}>View</Link>,
    },
  ];

  return (
    <Card>
      <Space style={{ marginBottom: 12 }}>
        <Input.Search
          placeholder="Search by name"
          allowClear
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 200 }}
        />

        <Select
          value={department}
          onChange={(v) => {
            setDepartment(v);
            ctx.setSelectedDepartment(v);
          }}
          options={categories.map((c) => ({ label: c, value: c }))}
          style={{ width: 200 }}
        />
      </Space>

      <Table
        columns={columns}
        dataSource={filtered}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </Card>
  );
}
