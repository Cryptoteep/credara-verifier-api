import { Router } from "express";
import { credentialStore } from "../storage/memoryStore";

export const analyticsRoutes = Router();

analyticsRoutes.get("/summary", async (_request, response, next) => {
  try {
    response.json(await credentialStore.getAnalyticsSummary());
  } catch (error) {
    next(error);
  }
});
