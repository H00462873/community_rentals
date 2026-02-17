import type { Express } from "express";
import type { Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // No backend API routes needed.
  // This app uses Firebase Auth + Firestore on the client side.
  return httpServer;
}
