import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createNPCSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all species
  app.get("/api/species", async (_req, res) => {
    try {
      const species = await storage.getSpecies();
      res.json(species);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch species" });
    }
  });

  // Get all careers
  app.get("/api/careers", async (_req, res) => {
    try {
      const careers = await storage.getCareers();
      res.json(careers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch careers" });
    }
  });

  // Get careers filtered by species
  app.get("/api/careers/:speciesId", async (req, res) => {
    try {
      const { speciesId } = req.params;
      const species = await storage.getSpecies();
      const selectedSpecies = species.find((s: any) => s.id === speciesId);
      
      if (!selectedSpecies) {
        return res.status(404).json({ error: "Species not found" });
      }
      
      const careers = await storage.getCareers();
      const filteredCareers = careers.filter((career: any) => 
        career.availableSpecies.includes(selectedSpecies.species)
      );
      res.json(filteredCareers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch careers for species" });
    }
  });

  // Get all talents
  app.get("/api/talents", async (_req, res) => {
    try {
      const talents = await storage.getTalents();
      res.json(talents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch talents" });
    }
  });

  // Get trait description
  app.get("/api/trait-description/:traitName", async (req, res) => {
    try {
      const traitName = decodeURIComponent(req.params.traitName);
      const description = storage.getTraitDescription(traitName);
      res.json({ name: traitName, description });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch trait description" });
    }
  });

  // Generate NPC
  app.post("/api/generate-npc", async (req, res) => {
    try {
      const validatedData = createNPCSchema.parse(req.body);
      const npc = await storage.generateNPC(validatedData);
      res.json(npc);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to generate NPC" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
