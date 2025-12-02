'use client';
import { Card, Flex } from "antd";

export default function DepartmentList({ departments }) {
  return (
    <Flex vertical gap="small">
      {departments.map((dept, i) => (
        <Card key={i} size="small">
          {typeof dept === "string" ? dept : dept.name}
        </Card>
      ))}
    </Flex>
  );
}
