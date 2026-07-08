import { Router } from "express";
import { certificateService } from "../services/certificateService";

export const certificatesRoutes = Router();

certificatesRoutes.get("/", async (_request, response, next) => {
  try {
    // TODO: Add CSV export for maintainer and issuer reporting workflows.
    response.json({ data: await certificateService.listCertificates() });
  } catch (error) {
    next(error);
  }
});

certificatesRoutes.get("/:id", async (request, response, next) => {
  try {
    const certificate = await certificateService.getCertificateById(request.params.id);

    if (!certificate) {
      response.status(404).json({ error: "Certificate not found." });
      return;
    }

    response.json({ data: certificate });
  } catch (error) {
    next(error);
  }
});

certificatesRoutes.post("/hash", (request, response) => {
  const { certificateId, issuerId, examTitle, resultStatus, issuedAt } = request.body ?? {};

  if (!certificateId || !issuerId || !examTitle || !resultStatus || !issuedAt) {
    response.status(400).json({
      error: "certificateId, issuerId, examTitle, resultStatus, and issuedAt are required."
    });
    return;
  }

  response.status(201).json({
    proofHash: certificateService.generateHash({
      certificateId,
      issuerId,
      examTitle,
      resultStatus,
      issuedAt
    })
  });
});
