import axios from "axios";
import type {
  IEmployee,
  IEmployeeCreate,
  IEmployeeUpdate,
} from "./employee.type";

const api = axios.create({
  baseURL: "http://localhost:8080/api", // 👈 chỉ tới /api
});

interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
  path: string;
}

export const employeeService = {
  getAll: async (): Promise<IEmployee[]> => {
    const res = await api.get<ApiResponse<IEmployee[]>>("/employees");
    console.log("API raw response:", res.data);
    return res.data.data;
  },
  getById: async (id: number): Promise<IEmployee> => {
    const res = await api.get<ApiResponse<IEmployee>>(`/employees/${id}`);
    return res.data.data;
  },
  create: async (payload: IEmployeeCreate): Promise<IEmployee> => {
    const res = await api.post<ApiResponse<IEmployee>>("/employees", payload);
    return res.data.data;
  },
  update: async (id: number, payload: IEmployeeUpdate): Promise<IEmployee> => {
    const res = await api.put<ApiResponse<IEmployee>>(
      `/employees/${id}`,
      payload
    );
    return res.data.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete<ApiResponse<null>>(`/employees/${id}`);
  },
};
