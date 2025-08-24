export type Gender = "NAM" | "NU" | "KHAC";

export interface IEmployee {
  id: number;
  fullName: string;
  email: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IEmployeeCreate {
  fullName: string;
  email: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  active: boolean;
  password: string;
}

export interface IEmployeeUpdate extends Omit<IEmployeeCreate, "email"> {}
