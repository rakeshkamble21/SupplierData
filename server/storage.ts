import { type User, type InsertUser, type Supplier, type InsertSupplier } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Supplier CRUD operations
  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: Partial<InsertSupplier>): Promise<Supplier | undefined>;
  deleteSupplier(id: string): Promise<boolean>;
  searchSuppliers(query: string): Promise<Supplier[]>;
  filterSuppliersByStatus(status: string): Promise<Supplier[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private suppliers: Map<string, Supplier>;

  constructor() {
    this.users = new Map();
    this.suppliers = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getSuppliers(): Promise<Supplier[]> {
    return Array.from(this.suppliers.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    const id = randomUUID();
    const now = new Date();
    const supplier: Supplier = { 
      ...insertSupplier, 
      id, 
      createdAt: now,
      updatedAt: now
    };
    this.suppliers.set(id, supplier);
    return supplier;
  }

  async updateSupplier(id: string, updateData: Partial<InsertSupplier>): Promise<Supplier | undefined> {
    const existing = this.suppliers.get(id);
    if (!existing) return undefined;

    const updated: Supplier = {
      ...existing,
      ...updateData,
      updatedAt: new Date()
    };
    this.suppliers.set(id, updated);
    return updated;
  }

  async deleteSupplier(id: string): Promise<boolean> {
    return this.suppliers.delete(id);
  }

  async searchSuppliers(query: string): Promise<Supplier[]> {
    const allSuppliers = await this.getSuppliers();
    const lowerQuery = query.toLowerCase();
    
    return allSuppliers.filter(supplier => 
      supplier.name.toLowerCase().includes(lowerQuery) ||
      supplier.email.toLowerCase().includes(lowerQuery) ||
      supplier.phone.toLowerCase().includes(lowerQuery)
    );
  }

  async filterSuppliersByStatus(status: string): Promise<Supplier[]> {
    const allSuppliers = await this.getSuppliers();
    return allSuppliers.filter(supplier => supplier.status === status);
  }
}

export const storage = new MemStorage();
