import React from "react";
import { Card, Avatar, Space } from "antd";
import EditEmployeeModal from "../../components/EditEmployeeModal";
import ActionButtons from "./ActionButtons";

export async function generateStaticParams() {
  const res = await fetch("https://dummyjson.com/users?limit=20", {
    cache: "force-cache",
  });

  const data = await res.json();
  return data.users.map((u) => ({
    id: String(u.id),
  }));
}

export default async function EmployeeDetail({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/users/${id}`, {
    cache: "force-cache",
  });

  if (!res.ok) return <div>User not found</div>;

  const user = await res.json();
  const department = user.company?.department || "General";

  return (
    <div>
      <h1>Employee Detail</h1>

      <Card>
        <Space align="start" size={24}>
          <Avatar src={user.image} size={120} />

          <div>
            <h2>
              {user.firstName} {user.lastName}
            </h2>

            <div>Email: {user.email}</div>
            <div>Phone: {user.phone}</div>
            <div>Age: {user.age}</div>
            <div>
              Address: {user.address.address}, {user.address.city}
            </div>
            <div>Company: {user.company.name}</div>
            <div>Department: {department}</div>

            <div style={{ marginTop: 12 }}>
              <EditEmployeeModal initial={user} />
              <ActionButtons user={user} />
            </div>
          </div>
        </Space>
      </Card>
    </div>
  );
}
