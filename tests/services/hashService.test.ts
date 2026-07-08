import { describe, expect, it } from "vitest";
import { generateProofHash } from "../../src/services/hashService";

describe("hashService", () => {
  it("creates stable hashes from safe fields only", () => {
    const input = {
      certificateId: "CRD-2026-0001",
      issuerId: "issuer-credara-academy",
      examTitle: "Applied Credential Verification",
      resultStatus: "passed",
      issuedAt: "2026-03-10T14:00:00.000Z"
    };

    expect(generateProofHash(input)).toBe(generateProofHash({ ...input }));
  });
});
