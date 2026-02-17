
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.items.list.path, async (req, res) => {
    const query = req.query.search as string | undefined;
    if (query) {
      const items = await storage.searchItems(query);
      return res.json(items);
    }
    const items = await storage.getItems();
    res.json(items);
  });

  app.get(api.items.get.path, async (req, res) => {
    const item = await storage.getItem(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  });

  app.post(api.items.create.path, async (req, res) => {
    try {
      const input = api.items.create.input.parse(req.body);
      const item = await storage.createItem(input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data
  const existingItems = await storage.getItems();
  if (existingItems.length === 0) {
    await storage.createItem({
      title: "Mountain Bike",
      description: "A sturdy mountain bike, perfect for trails. 21 speeds.",
      price: 2500, // $25.00
      category: "Sports",
      imageUrl: "https://images.unsplash.com/photo-1576435728678-be95e39e565c",
      ownerContact: "alex@example.com",
    });
    await storage.createItem({
      title: "Camping Tent (4 Person)",
      description: "Spacious tent for weekend getaways. Waterproof and easy to set up.",
      price: 1500, // $15.00
      category: "Camping",
      imageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4",
      ownerContact: "sarah@example.com",
    });
    await storage.createItem({
      title: "Projector",
      description: "HD Projector for movie nights. Comes with HDMI cable.",
      price: 3000, // $30.00
      category: "Electronics",
      imageUrl: "https://images.unsplash.com/photo-1517604931442-710c8e052967",
      ownerContact: "mike@example.com",
    });
    await storage.createItem({
      title: "Power Drill Set",
      description: "Cordless drill with various bits. Great for DIY projects.",
      price: 1000, // $10.00
      category: "Tools",
      imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c",
      ownerContact: "lisa@example.com",
    });
  }

  return httpServer;
}
