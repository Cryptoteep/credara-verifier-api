import type { Certificate } from "../types/certificate";
import type { Issuer } from "../types/issuer";
import { generateProofHash } from "../services/hashService";

export const sampleIssuers: Issuer[] = [
  {
    id: "issuer-credara-academy",
    name: "Credara Academy",
    walletAddress: "0xMockCredaraAcademy000000000000000000000001",
    status: "active",
    issuedCertificates: 2,
    createdAt: "2026-01-15T10:00:00.000Z"
  },
  {
    id: "issuer-summit-testing",
    name: "Summit Testing Center",
    walletAddress: "0xMockSummitTesting00000000000000000000002",
    status: "active",
    issuedCertificates: 1,
    createdAt: "2026-02-03T09:30:00.000Z"
  },
  {
    id: "issuer-legacy-board",
    name: "Legacy Certification Board",
    walletAddress: "0xMockLegacyBoard0000000000000000000000003",
    status: "inactive",
    issuedCertificates: 1,
    createdAt: "2025-10-11T12:00:00.000Z"
  }
];

const certificateSeeds: Omit<Certificate, "proofHash">[] = [
  {
    id: "cert-001",
    certificateId: "CRD-2026-0001",
    studentDisplayName: "A. Morgan",
    issuerId: "issuer-credara-academy",
    issuerName: "Credara Academy",
    examTitle: "Applied Credential Verification",
    resultStatus: "passed",
    scoreBand: "90-100",
    issuedAt: "2026-03-10T14:00:00.000Z",
    expiresAt: "2028-03-10T14:00:00.000Z",
    status: "valid"
  },
  {
    id: "cert-002",
    certificateId: "CRD-2026-0002",
    studentDisplayName: "B. Taylor",
    issuerId: "issuer-credara-academy",
    issuerName: "Credara Academy",
    examTitle: "Secure Exam Operations",
    resultStatus: "passed",
    scoreBand: "80-89",
    issuedAt: "2026-04-05T11:30:00.000Z",
    expiresAt: "2028-04-05T11:30:00.000Z",
    status: "revoked"
  },
  {
    id: "cert-003",
    certificateId: "CRD-2025-0009",
    studentDisplayName: "C. Rivera",
    issuerId: "issuer-summit-testing",
    issuerName: "Summit Testing Center",
    examTitle: "Credential Data Privacy",
    resultStatus: "passed",
    scoreBand: "70-79",
    issuedAt: "2025-01-08T08:45:00.000Z",
    expiresAt: "2026-01-08T08:45:00.000Z",
    status: "expired"
  },
  {
    id: "cert-004",
    certificateId: "CRD-2026-0010",
    studentDisplayName: "D. Chen",
    issuerId: "issuer-legacy-board",
    issuerName: "Legacy Certification Board",
    examTitle: "Mock Blockchain Credentialing",
    resultStatus: "passed",
    scoreBand: "90-100",
    issuedAt: "2026-05-21T16:20:00.000Z",
    expiresAt: "2028-05-21T16:20:00.000Z",
    status: "valid"
  }
];

export const sampleCertificates: Certificate[] = certificateSeeds.map((certificate) => ({
  ...certificate,
  proofHash: generateProofHash(certificate)
}));
