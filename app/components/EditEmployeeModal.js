"use client";
import React, { useState } from "react";
import { Modal, Form, Input, Button, message } from "antd";

export default function EditEmployeeModal({ initial }) {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const openModal = () => {
    form.setFieldsValue({
      firstName: initial.firstName,
      lastName: initial.lastName,
      email: initial.email,
      phone: initial.phone,
    });
    setOpen(true);
  };

  const submit = (values) => {
    console.log("Updated locally:", values);
    message.success("Employee updated locally (no API)");
    setOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={openModal}>
        Edit
      </Button>

      <Modal
        open={open}
        title="Edit Employee"
        onCancel={() => setOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={submit}>
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Save
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
