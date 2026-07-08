import { credentialStore } from "../storage/memoryStore";
import type { CredentialStore } from "../storage/store";
import type { VerificationRequest, VerificationResult } from "../types/verification";
import { toCertificateSummary } from "./certificateService";

export class VerificationService {
  constructor(private readonly store: CredentialStore = credentialStore) {}

  async verify(request: VerificationRequest): Promise<VerificationResult> {
    // TODO: Add a real smart contract verification adapter for on-chain proof lookups.
    const certificate = await this.store.getCertificateByCertificateId(request.certificateId);

    if (!certificate) {
      return {
        verified: false,
        status: "not_found",
        reason: "Certificate was not found in the mock credential store.",
        certificate: null
      };
    }

    const summary = toCertificateSummary(certificate);

    if (certificate.proofHash !== request.proofHash) {
      return {
        verified: false,
        status: "invalid",
        reason: "Proof hash does not match the certificate record.",
        certificate: summary
      };
    }

    if (certificate.status === "revoked") {
      return {
        verified: false,
        status: "revoked",
        reason: "Certificate proof matches, but the credential has been revoked.",
        certificate: summary
      };
    }

    if (certificate.status === "expired") {
      return {
        verified: false,
        status: "expired",
        reason: "Certificate proof matches, but the credential is expired.",
        certificate: summary
      };
    }

    return {
      verified: true,
      status: "valid",
      reason: "Certificate proof hash matches an active mock credential record.",
      certificate: summary
    };
  }
}

export const verificationService = new VerificationService();
