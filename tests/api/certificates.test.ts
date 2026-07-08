import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/server/app";
import { generateProofHash } from "../../src/services/hashService";

describe("certificate routes", () => {
  it("lists certificates", async () => {
    const response = await request(createApp()).get("/certificates").expect(200);

    expect(response.body.data).toHaveLength(4);
    expect(response.body.data[0]).toHaveProperty("proofHash");
  });

  it("returns a certificate by internal id", async () => {
    const response = await request(createApp()).get("/certificates/cert-001").expect(200);

    expect(response.body.data).toMatchObject({
      id: "cert-001",
      certificateId: "CRD-2026-0001",
      status: "valid"
    });
  });

  it("generates deterministic certificate hashes", async () => {
    const body = {
      certificateId: "CRD-2026-0999",
      issuerId: "issuer-credara-academy",
      examTitle: "Applied Credential Verification",
      resultStatus: "passed",
      issuedAt: "2026-07-01T12:00:00.000Z"
    };

    const response = await request(createApp()).post("/certificates/hash").send(body).expect(201);

    expect(response.body.proofHash).toBe(generateProofHash(body));
  });
});
