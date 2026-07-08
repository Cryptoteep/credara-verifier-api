import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/server/app";

describe("GET /analytics/summary", () => {
  it("returns credential analytics", async () => {
    const response = await request(createApp()).get("/analytics/summary").expect(200);

    expect(response.body).toEqual({
      totalCertificates: 4,
      validCertificates: 2,
      revokedCertificates: 1,
      expiredCertificates: 1,
      activeIssuers: 2,
      verificationReadyCount: 2
    });
  });
});
