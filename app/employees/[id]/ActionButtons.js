'use client';
import { Button } from "antd";

export default function ActionButtons({ user }) {
  return (
    <div style={{ marginTop: 12 }}>
      <Button type="default" onClick={() => history.back()}>
        Back
      </Button>

      <Button
        danger
        style={{ marginLeft: 8 }}
        onClick={() => alert(`Deleted locally: ${user.firstName}`)}
      >
        Delete
      </Button>
    </div>
  );
}
