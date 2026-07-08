import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { analyticsRoutes } from "../api/analyticsRoutes";
import { certificatesRoutes } from "../api/certificatesRoutes";
import { healthRoutes } from "../api/healthRoutes";
import { issuersRoutes } from "../api/issuersRoutes";
import { verificationRoutes } from "../api/verificationRoutes";
import { logger } from "../utils/logger";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // TODO: Add rate limiting before exposing public verification endpoints.
  app.use("/health", healthRoutes);
  app.use("/certificates", certificatesRoutes);
  app.use("/verify", verificationRoutes);
  app.use("/issuers", issuersRoutes);
  app.use("/analytics", analyticsRoutes);

  app.use((_request, response) => {
    response.status(404).json({ error: "Route not found." });
  });

  const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    logger.error("Unhandled API error", { error: error instanceof Error ? error.message : error });
    response.status(500).json({ error: "Internal server error." });
  };

  app.use(errorHandler);

  return app;
};
