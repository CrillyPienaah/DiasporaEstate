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

    // Seed authentic E. Wells properties
    const ewellsProperties: Property[] = [
      {
        id: "A199",
        name: "5 Bedroom Executive House",
        description: "Premium E. Wells development in prestigious East Legon. High rental demand area with excellent appreciation potential in gated community.",
        location: "East Legon, Accra, Ghana • 5 Bedrooms",
        propertyType: "residential",
        imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
        targetRaise: "650000.00",
        minInvestment: "5000.00",
        expectedIrr: "7.20",
        currentRaised: "455000.00",
        units: 5,
        squareFeet: 4844, // 450 sqm converted
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "A069",
        name: "4 Bedroom Townhouse + BQ",
        description: "Modern townhouse in diplomatic Cantonments area. Includes boys quarters with modern finishing near international schools.",
        location: "Cantonments, Accra, Ghana • 4 Bedrooms",
        propertyType: "residential",
        imageUrl: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=800&q=80",
        targetRaise: "550000.00",
        minInvestment: "5000.00",
        expectedIrr: "6.80",
        currentRaised: "385000.00",
        units: 4,
        squareFeet: 3444, // 320 sqm converted
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "A038",
        name: "3 Bedroom Luxury Apartment",
        description: "High-end apartment in Airport Residential Area with excellent finishing. Perfect for executive rentals with strong ROI potential.",
        location: "Airport Residential, Accra, Ghana • 3 Bedrooms",
        propertyType: "residential",
        imageUrl: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
        targetRaise: "480000.00",
        minInvestment: "5000.00",
        expectedIrr: "8.10",
        currentRaised: "336000.00",
        units: 3,
        squareFeet: 3014, // 280 sqm converted
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "A039",
        name: "3 Bedroom Townhouse",
        description: "Affordable luxury townhouse in developing Tema area with high ROI potential. Perfect for rental income near industrial area.",
        location: "Tema Community 25, Tema, Ghana • 3 Bedrooms",
        propertyType: "residential",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        targetRaise: "250000.00",
        minInvestment: "3000.00",
        expectedIrr: "9.20",
        currentRaised: "175000.00",
        units: 3,
        squareFeet: 2368, // 220 sqm converted
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "A068",
        name: "Studio Apartment - Investment Special",
        description: "High-yield studio apartment in vibrant Osu district. Perfect for short-term rentals targeting young professionals on Oxford Street.",
        location: "Osu, Accra, Ghana • Studio",
        propertyType: "residential",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
        targetRaise: "130000.00",
        minInvestment: "2000.00",
        expectedIrr: "11.50",
        currentRaised: "91000.00",
        units: 1,
        squareFeet: 700, // 65 sqm converted
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "A201",
        name: "2 Bedroom Garden Apartment",
        description: "Garden apartment in serene Labone neighborhood. Quiet residential embassy area with private garden space, rare in Accra.",
        location: "Labone, Accra, Ghana • 2 Bedrooms",
        propertyType: "residential",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
        targetRaise: "320000.00",
        minInvestment: "4000.00",
        expectedIrr: "7.80",
        currentRaised: "224000.00",
        units: 2,
        squareFeet: 1938, // 180 sqm converted
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "A301",
        name: "Commercial Office Space",
        description: "B2B investment opportunity in prime Ring Road Central location with stable corporate tenants and excellent returns.",
        location: "Ring Road Central, Accra, Ghana • Commercial",
        propertyType: "commercial",
        imageUrl: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80",
        targetRaise: "890000.00",
        minInvestment: "10000.00",
        expectedIrr: "12.50",
        currentRaised: "623000.00",
        units: null,
        squareFeet: 8500,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "A155",
        name: "2 Bedroom Investment Starter",
        description: "Perfect first investment opportunity in growing Spintex area with strong rental demand and affordable entry point.",
        location: "Spintex, Accra, Ghana • 2 Bedrooms",
        propertyType: "residential",
        imageUrl: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800&q=80",
        targetRaise: "180000.00",
        minInvestment: "2500.00",
        expectedIrr: "9.80",
        currentRaised: "126000.00",
        units: 2,
        squareFeet: 1400,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "L101",
        name: "Premium Land - Future Development",
        description: "High appreciation potential land banking opportunity in scenic Aburi Hills with excellent growth prospects.",
        location: "Aburi Hills, Ghana • Land",
        propertyType: "land",
        imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
        targetRaise: "95000.00",
        minInvestment: "1500.00",
        expectedIrr: "15.00",
        currentRaised: "57000.00",
        units: null,
        squareFeet: 21780, // 1 acre converted to sqft
        isActive: true,
        createdAt: new Date(),
      },
    ];

    ewellsProperties.forEach(property => this.properties.set(property.id, property));

    // Seed demo user
    const demoUser: User = {
      id: "demo-user-id",
      username: "christopher.pienaah",
      email: "christopher@example.com",
      firstName: "Christopher",
      lastName: "Crilly Pienaah",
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
