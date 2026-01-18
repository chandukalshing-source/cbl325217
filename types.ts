
export enum UserRole {
  LABOUR = 'LABOUR',
  PROVIDER = 'PROVIDER',
  VEHICLE_OWNER = 'VEHICLE_OWNER',
  ADMIN = 'ADMIN'
}

export enum AdminLevel {
  SUPER = 'SUPER',
  STATE = 'STATE',
  DISTRICT = 'DISTRICT'
}

export interface User {
  id: string;
  name: string;
  mobile: string;
  role: UserRole;
  state: string;
  district: string;
  pincode: string;
  approved: boolean;
  createdAt: number;
  adminLevel?: AdminLevel;
}

export interface LabourProfile {
  id: string;
  userId: string;
  workCategory: string;
  dailyRate: number;
  availability: boolean;
  state: string;
  district: string;
  pincode: string;
}

export interface WorkPost {
  id: string;
  providerId: string;
  workCategory: string;
  labourCount: number;
  workDate: string;
  payment: number;
  state: string;
  district: string;
  pincode: string;
  description?: string;
  createdAt: number;
}

export interface Vehicle {
  id: string;
  ownerId: string;
  type: string;
  rate: number;
  driverAvailable: boolean;
  photoUrl: string;
  state: string;
  district: string;
  pincode: string;
  approved: boolean;
  createdAt: number;
}
