import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/server/app";

describe("GET /issuers", () => {
  it("lists issuer records", async () => {
    const response = await request(createApp()).get("/issuers").expect(200);

    expect(response.body.data).toHaveLength(3);
    expect(response.body.data[0]).toHaveProperty("walletAddress");
  });
});
