import { type User, type InsertUser, type Property, type InsertProperty, type Investment, type InsertInvestment, type PortfolioMetrics, type InsertPortfolioMetrics, type PlatformStats, type InsertPlatformStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Properties
  getProperties(): Promise<Property[]>;
  getFeaturedProperties(): Promise<Property[]>;
  getProperty(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updatePropertyRaised(id: string, amount: string): Promise<void>;

  // Investments
  getInvestmentsByUser(userId: string): Promise<Investment[]>;
  createInvestment(investment: InsertInvestment): Promise<Investment>;

  // Portfolio Metrics
  getPortfolioMetrics(userId: string): Promise<PortfolioMetrics | undefined>;
  updatePortfolioMetrics(userId: string, metrics: InsertPortfolioMetrics): Promise<PortfolioMetrics>;

  // Platform Stats
  getPlatformStats(): Promise<PlatformStats | undefined>;
  updatePlatformStats(stats: InsertPlatformStats): Promise<PlatformStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private properties: Map<string, Property>;
  private investments: Map<string, Investment>;
  private portfolioMetrics: Map<string, PortfolioMetrics>;
  private platformStats: PlatformStats | undefined;

  constructor() {
    this.users = new Map();
    this.properties = new Map();
    this.investments = new Map();
    this.portfolioMetrics = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed platform stats
    this.platformStats = {
      id: randomUUID(),
      totalInvestment: "125000000.00",
      activeInvestors: 8500,
      avgReturns: "12.40",
      propertiesFunded: 450,
      updatedAt: new Date(),
    };

    // Seed properties
    const sampleProperties: Property[] = [
      {
        id: randomUUID(),
        name: "Atlanta Garden Residences",
        description: "Modern multifamily residential complex in growing Atlanta neighborhood with strong rental demand and appreciation potential.",
        location: "Atlanta, GA • 48 Units",
        propertyType: "multifamily",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        targetRaise: "2800000.00",
        minInvestment: "5000.00",
        expectedIrr: "14.20",
        currentRaised: "1904000.00",
        units: 48,
        squareFeet: null,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Houston Tech Hub",
        description: "Premium commercial office space in Houston's emerging tech district with long-term corporate tenants and stable cash flow.",
        location: "Houston, TX • 125,000 sq ft",
        propertyType: "commercial",
        imageUrl: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        targetRaise: "5200000.00",
        minInvestment: "10000.00",
        expectedIrr: "11.80",
        currentRaised: "4368000.00",
        units: null,
        squareFeet: 125000,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Miami Shores Village",
        description: "Luxury townhome development project in Miami with high-end finishes and premium location near beaches and downtown.",
        location: "Miami, FL • 24 Townhomes",
        propertyType: "development",
        imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        targetRaise: "3600000.00",
        minInvestment: "7500.00",
        expectedIrr: "16.50",
        currentRaised: "1620000.00",
        units: 24,
        squareFeet: null,
        isActive: true,
        createdAt: new Date(),
      },
    ];

    sampleProperties.forEach(property => this.properties.set(property.id, property));

    // Seed demo user
    const demoUser: User = {
      id: "demo-user-id",
      username: "marcus.johnson",
      email: "marcus@example.com",
      firstName: "Marcus",
      lastName: "Johnson",
      password: "hashedpassword",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Seed portfolio metrics for demo user
    const demoMetrics: PortfolioMetrics = {
      id: randomUUID(),
      userId: demoUser.id,
      totalValue: "84250.00",
      monthlyIncome: "2847.00",
      propertyCount: 7,
      growthPercentage: "8.30",
      incomeGrowthPercentage: "12.10",
      updatedAt: new Date(),
    };
    this.portfolioMetrics.set(demoUser.id, demoMetrics);
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Properties
  async getProperties(): Promise<Property[]> {
    return Array.from(this.properties.values()).filter(p => p.isActive);
  }

  async getFeaturedProperties(): Promise<Property[]> {
    return Array.from(this.properties.values()).filter(p => p.isActive).slice(0, 6);
  }

  async getProperty(id: string): Promise<Property | undefined> {
    return this.properties.get(id);
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const id = randomUUID();
    const property: Property = {
      ...insertProperty,
      id,
      currentRaised: "0.00",
      createdAt: new Date(),
    };
    this.properties.set(id, property);
    return property;
  }

  async updatePropertyRaised(id: string, amount: string): Promise<void> {
    const property = this.properties.get(id);
    if (property) {
      property.currentRaised = amount;
      this.properties.set(id, property);
    }
  }

  // Investments
  async getInvestmentsByUser(userId: string): Promise<Investment[]> {
    return Array.from(this.investments.values()).filter(inv => inv.userId === userId);
  }

  async createInvestment(insertInvestment: InsertInvestment): Promise<Investment> {
    const id = randomUUID();
    const investment: Investment = {
      ...insertInvestment,
      id,
      createdAt: new Date(),
    };
    this.investments.set(id, investment);
    return investment;
  }

  // Portfolio Metrics
  async getPortfolioMetrics(userId: string): Promise<PortfolioMetrics | undefined> {
    return this.portfolioMetrics.get(userId);
  }

  async updatePortfolioMetrics(userId: string, metrics: InsertPortfolioMetrics): Promise<PortfolioMetrics> {
    const updated: PortfolioMetrics = {
      ...metrics,
      id: randomUUID(),
      updatedAt: new Date(),
    };
    this.portfolioMetrics.set(userId, updated);
    return updated;
  }

  // Platform Stats
  async getPlatformStats(): Promise<PlatformStats | undefined> {
    return this.platformStats;
  }

  async updatePlatformStats(stats: InsertPlatformStats): Promise<PlatformStats> {
    this.platformStats = {
      ...stats,
      id: randomUUID(),
      updatedAt: new Date(),
    };
    return this.platformStats;
  }
}

export const storage = new MemStorage();
