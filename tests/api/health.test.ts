import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/server/app";

describe("GET /health", () => {
  it("returns service health metadata", async () => {
    const response = await request(createApp()).get("/health").expect(200);

    expect(response.body).toMatchObject({
      status: "ok",
      service: "Credara Verifier API",
      mockMode: true,
      version: "1.0.0"
    });
    expect(typeof response.body.uptime).toBe("number");
    expect(new Date(response.body.timestamp).toString()).not.toBe("Invalid Date");
  });
});
