import { UsergroupDeleteOutlined } from "@ant-design/icons";
import type { RouteItem } from "../../routes";
import EmployeePage from "./EmployeePage";

export const routeEmployee: RouteItem[] = [
  {
    path: "/employees",
    label: "Employees",
    key: "employees",
    icon: <UsergroupDeleteOutlined />,
    element: <EmployeePage />,
    isShowMenu: true, // Hiển thị menu cho route này
    isPrivate: true, // Chỉ cho phép người dùng đã đăng nhập truy cập
  },
];
