import type { CertificateSummary } from "./certificate";

export interface VerificationRequest {
  certificateId: string;
  proofHash: string;
}

export interface VerificationResult {
  verified: boolean;
  status: "valid" | "revoked" | "expired" | "not_found" | "invalid";
  reason: string;
  certificate: CertificateSummary | null;
}
