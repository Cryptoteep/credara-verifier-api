import { Router } from "express";
import { env } from "../config/env";
import { nowIso } from "../utils/time";

export const healthRoutes = Router();

healthRoutes.get("/", (_request, response) => {
  response.json({
    status: "ok",
    service: "Credara Verifier API",
    uptime: process.uptime(),
    timestamp: nowIso(),
    mockMode: env.mockMode,
    version: env.version
  });
});
