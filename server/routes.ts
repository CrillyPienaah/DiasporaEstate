import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPropertySchema, insertInvestmentSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Platform stats
  app.get("/api/platform-stats", async (_req, res) => {
    try {
      const stats = await storage.getPlatformStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch platform stats" });
    }
  });

  // Properties
  app.get("/api/properties", async (_req, res) => {
    try {
      const properties = await storage.getProperties();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get("/api/properties/featured", async (_req, res) => {
    try {
      const properties = await storage.getFeaturedProperties();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured properties" });
    }
  });

  app.get("/api/properties/:id", async (req, res) => {
    try {
      const property = await storage.getProperty(req.params.id);
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch property" });
    }
  });

  app.post("/api/properties", async (req, res) => {
    try {
      const validatedData = insertPropertySchema.parse(req.body);
      const property = await storage.createProperty(validatedData);
      res.status(201).json(property);
    } catch (error) {
      res.status(400).json({ message: "Invalid property data" });
    }
  });

  // Portfolio metrics for demo user
  app.get("/api/portfolio/metrics", async (_req, res) => {
    try {
      const demoUserId = "demo-user-id";
      const metrics = await storage.getPortfolioMetrics(demoUserId);
      if (!metrics) {
        return res.status(404).json({ message: "Portfolio metrics not found" });
      }
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch portfolio metrics" });
    }
  });

  // Investments
  app.post("/api/investments", async (req, res) => {
    try {
      const validatedData = insertInvestmentSchema.parse(req.body);
      const investment = await storage.createInvestment(validatedData);
      
      // Update property's current raised amount
      const property = await storage.getProperty(validatedData.propertyId);
      if (property) {
        const newRaised = (parseFloat(property.currentRaised) + parseFloat(validatedData.amount)).toFixed(2);
        await storage.updatePropertyRaised(validatedData.propertyId, newRaised);
      }
      
      res.status(201).json(investment);
    } catch (error) {
      res.status(400).json({ message: "Invalid investment data" });
    }
  });

  // Performance monitoring endpoint
  app.get("/api/health", (_req, res) => {
    const start = Date.now();
    res.json({ 
      status: "healthy", 
      timestamp: new Date().toISOString(),
      responseTime: Date.now() - start 
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
