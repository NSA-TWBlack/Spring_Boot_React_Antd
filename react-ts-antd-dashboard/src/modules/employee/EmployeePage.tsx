import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Button,
  Table,
  Modal,
  Form,
  Input,
  Switch,
  DatePicker,
  Select,
  message,
  Space,
} from "antd";
import { employeeService } from "./employee.service";
import type { IEmployee, IEmployeeCreate } from "./employee.type";
import dayjs from "dayjs";

const EmployeePage = () => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form] = Form.useForm();

  // lấy danh sách nhân viên
  const { data: employees, isLoading } = useQuery<IEmployee[]>({
    queryKey: ["employees"],
    queryFn: employeeService.getAll,
  });

  // thêm nhân viên
  const createMutation = useMutation({
    mutationFn: (data: IEmployeeCreate) => employeeService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      setOpen(false);
      form.resetFields();
      message.success("Thêm nhân viên thành công!");
    },
  });

  // cập nhật nhân viên
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: IEmployeeCreate }) =>
      employeeService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      setOpen(false);
      setEditingId(null);
      form.resetFields();
      message.success("Cập nhật nhân viên thành công!");
    },
  });

  // xoá nhân viên
  const deleteMutation = useMutation({
    mutationFn: (id: number) => employeeService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      message.success("Xoá thành công!");
    },
  });

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Họ tên", dataIndex: "fullName" },
    { title: "Email", dataIndex: "email" },
    { title: "Ngày sinh", dataIndex: "dateOfBirth" },
    { title: "Giới tính", dataIndex: "gender" },
    { title: "SĐT", dataIndex: "phoneNumber" },
    {
      title: "Trạng thái",
      dataIndex: "active",
      render: (val: boolean) => (val ? "Active" : "Inactive"),
    },
    {
      title: "Hành động",
      render: (_: any, record: IEmployee) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setOpen(true);
              setEditingId(record.id);
              form.setFieldsValue({
                ...record,
                dateOfBirth: record.dateOfBirth
                  ? dayjs(record.dateOfBirth)
                  : null,
              });
            }}
          >
            Sửa
          </Button>
          <Button danger onClick={() => deleteMutation.mutate(record.id)}>
            Xoá
          </Button>
        </Space>
      ),
    },
  ];

  // submit form (cả thêm và sửa)
  const onFinish = (values: any) => {
    const payload: IEmployeeCreate = {
      ...values,
      dateOfBirth: values.dateOfBirth?.format("YYYY-MM-DD"),
    };

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <Button
        type="primary"
        onClick={() => {
          setOpen(true);
          setEditingId(null);
          form.resetFields();
        }}
      >
        + Thêm nhân viên
      </Button>

      <Table
        style={{ marginTop: 16 }}
        loading={isLoading}
        dataSource={employees}
        rowKey="id"
        columns={columns}
      />

      <Modal
        open={open}
        title={editingId ? "Sửa nhân viên" : "Thêm nhân viên"}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={createMutation.isPending || updateMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="fullName"
            label="Họ tên"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          {!editingId && (
            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, type: "email" }]}
            >
              <Input />
            </Form.Item>
          )}
          <Form.Item name="dateOfBirth" label="Ngày sinh">
            <DatePicker format="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item name="gender" label="Giới tính">
            <Select
              options={[
                { value: "NAM", label: "Nam" },
                { value: "NU", label: "Nữ" },
                { value: "KHAC", label: "Khác" },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="phoneNumber"
            label="Số điện thoại"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="active" label="Hoạt động" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[{ required: true }]}
          >
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default EmployeePage;
