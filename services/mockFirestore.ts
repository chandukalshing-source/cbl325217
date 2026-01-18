
import { User, LabourProfile, WorkPost, Vehicle } from '../types';

// Initial Mock Data
const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Rajesh Kumar',
    mobile: '9876543210',
    role: 'LABOUR' as any,
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    pincode: '226001',
    approved: true,
    createdAt: Date.now()
  }
];

const MOCK_LABOUR: LabourProfile[] = [
  {
    id: 'l1',
    userId: 'u1',
    workCategory: 'Agriculture',
    dailyRate: 400,
    availability: true,
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    pincode: '226001'
  }
];

const MOCK_WORK_POSTS: (WorkPost & { providerName: string; providerMobile: string })[] = [
  {
    id: 'w1',
    providerId: 'p1',
    providerName: 'Suresh Patel',
    providerMobile: '9876543210',
    workCategory: 'Agriculture',
    labourCount: 5,
    workDate: '2024-06-15',
    payment: 450,
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    pincode: '226001',
    description: 'Need 5 people for wheat harvesting. Early morning start.',
    createdAt: Date.now()
  },
  {
    id: 'w2',
    providerId: 'p2',
    providerName: 'Amit Singh',
    providerMobile: '9123456789',
    workCategory: 'Construction',
    labourCount: 3,
    workDate: '2024-06-16',
    payment: 600,
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    pincode: '226001',
    description: 'Wall plastering work for new house construction.',
    createdAt: Date.now()
  },
  {
    id: 'w3',
    providerId: 'p3',
    providerName: 'Vijay Varma',
    providerMobile: '8877665544',
    workCategory: 'Loading/Unloading',
    labourCount: 2,
    workDate: '2024-06-14',
    payment: 550,
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    pincode: '226001',
    description: 'Unloading cement bags from truck.',
    createdAt: Date.now()
  }
];

const MOCK_VEHICLES: (Vehicle & { ownerName: string; ownerMobile: string })[] = [
  {
    id: 'v1',
    ownerId: 'u2',
    ownerName: 'Vikram Singh',
    ownerMobile: '9988776655',
    type: 'Tractor',
    rate: 1500,
    driverAvailable: true,
    photoUrl: 'https://images.unsplash.com/photo-1594913785162-e67869680da3?auto=format&fit=crop&q=80&w=200&h=200',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    pincode: '226001',
    approved: true,
    createdAt: Date.now()
  },
  {
    id: 'v2',
    ownerId: 'u3',
    ownerName: 'Mahesh Babu',
    ownerMobile: '8877665544',
    type: 'Pickup Van',
    rate: 1200,
    driverAvailable: true,
    photoUrl: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=200&h=200',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    pincode: '226010',
    approved: true,
    createdAt: Date.now()
  },
  {
    id: 'v3',
    ownerId: 'u4',
    ownerName: 'Sanjay Dutt',
    ownerMobile: '7766554433',
    type: 'JCB/Excavator',
    rate: 5000,
    driverAvailable: true,
    photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=200&h=200',
    state: 'Maharashtra',
    district: 'Mumbai',
    pincode: '400001',
    approved: true,
    createdAt: Date.now()
  }
];

class MockFirestore {
  users = [...MOCK_USERS];
  labour = [...MOCK_LABOUR];
  workPosts = [...MOCK_WORK_POSTS];
  vehicles = [...MOCK_VEHICLES];

  async getUser(id: string) {
    return this.users.find(u => u.id === id);
  }

  async createUser(user: User) {
    this.users.push(user);
    return user;
  }

  async createWorkPost(post: WorkPost) {
    this.workPosts.unshift(post as any);
    return post;
  }

  async createVehicle(vehicle: Vehicle & { ownerName: string; ownerMobile: string }) {
    this.vehicles.unshift(vehicle);
    return vehicle;
  }

  async getWorkPosts(filters: Partial<WorkPost>) {
    return this.workPosts.filter(p => {
      let match = true;
      if (filters.pincode && p.pincode !== filters.pincode) match = false;
      if (filters.district && p.district !== filters.district) match = false;
      if (filters.state && p.state !== filters.state) match = false;
      return match;
    });
  }

  async getLabourProfiles(filters: Partial<LabourProfile>) {
    return this.labour.filter(l => {
      let match = true;
      if (filters.pincode && l.pincode !== filters.pincode) match = false;
      if (filters.userId && l.userId !== filters.userId) match = false;
      return match;
    });
  }

  async updateLabourAvailability(userId: string, availability: boolean) {
    const profile = this.labour.find(l => l.userId === userId);
    if (profile) {
      profile.availability = availability;
      return profile;
    }
    return null;
  }

  async getVehicles(filters: { state: string; district: string }) {
    return this.vehicles.filter(v => 
      v.state === filters.state && v.district === filters.district && v.approved
    );
  }
}

export const db = new MockFirestore();
