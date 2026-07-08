import { describe, expect, it } from "vitest";
import { MemoryCredentialStore } from "../../src/storage/memoryStore";
import { sampleCertificates, sampleIssuers } from "../../src/utils/sampleData";

describe("MemoryCredentialStore", () => {
  it("returns isolated certificate arrays", async () => {
    const store = new MemoryCredentialStore(sampleCertificates, sampleIssuers);
    const certificates = await store.listCertificates();

    certificates.pop();

    expect(await store.listCertificates()).toHaveLength(sampleCertificates.length);
  });

  it("finds certificates by public certificate id", async () => {
    const store = new MemoryCredentialStore(sampleCertificates, sampleIssuers);

    await expect(store.getCertificateByCertificateId("CRD-2026-0001")).resolves.toMatchObject({
      id: "cert-001"
    });
  });
});
