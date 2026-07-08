import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/server/app";
import { sampleCertificates } from "../../src/utils/sampleData";

describe("POST /verify", () => {
  it("verifies a valid certificate", async () => {
    const certificate = sampleCertificates.find((item) => item.status === "valid");

    const response = await request(createApp())
      .post("/verify")
      .send({ certificateId: certificate?.certificateId, proofHash: certificate?.proofHash })
      .expect(200);

    expect(response.body).toMatchObject({
      verified: true,
      status: "valid"
    });
  });

  it("does not verify a revoked certificate", async () => {
    const certificate = sampleCertificates.find((item) => item.status === "revoked");

    const response = await request(createApp())
      .post("/verify")
      .send({ certificateId: certificate?.certificateId, proofHash: certificate?.proofHash })
      .expect(200);

    expect(response.body).toMatchObject({
      verified: false,
      status: "revoked"
    });
  });

  it("rejects an invalid proof hash", async () => {
    const certificate = sampleCertificates[0];

    const response = await request(createApp())
      .post("/verify")
      .send({ certificateId: certificate.certificateId, proofHash: "bad-hash" })
      .expect(200);

    expect(response.body).toMatchObject({
      verified: false,
      status: "invalid"
    });
  });
});
