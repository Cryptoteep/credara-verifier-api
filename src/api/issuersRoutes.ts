import { Router } from "express";
import { issuerService } from "../services/issuerService";

export const issuersRoutes = Router();

issuersRoutes.get("/", async (_request, response, next) => {
  try {
    response.json({ data: await issuerService.listIssuers() });
  } catch (error) {
    next(error);
  }
});
