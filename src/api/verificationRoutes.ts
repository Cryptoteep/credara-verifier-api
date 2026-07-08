import { Router } from "express";
import { verificationService } from "../services/verificationService";

export const verificationRoutes = Router();

verificationRoutes.post("/", async (request, response, next) => {
  try {
    const { certificateId, proofHash } = request.body ?? {};

    if (!certificateId || !proofHash) {
      response.status(400).json({ error: "certificateId and proofHash are required." });
      return;
    }

    response.json(await verificationService.verify({ certificateId, proofHash }));
  } catch (error) {
    next(error);
  }
});
