export type CertificateStatus = "valid" | "revoked" | "expired";

export interface Certificate {
  id: string;
  certificateId: string;
  studentDisplayName: string;
  issuerId: string;
  issuerName: string;
  examTitle: string;
  resultStatus: string;
  scoreBand: string;
  proofHash: string;
  issuedAt: string;
  expiresAt: string;
  status: CertificateStatus;
}

export interface CertificateHashInput {
  certificateId: string;
  issuerId: string;
  examTitle: string;
  resultStatus: string;
  issuedAt: string;
}

export interface CertificateSummary {
  id: string;
  certificateId: string;
  issuerId: string;
  issuerName: string;
  examTitle: string;
  resultStatus: string;
  proofHash: string;
  issuedAt: string;
  expiresAt: string;
  status: CertificateStatus;
}
