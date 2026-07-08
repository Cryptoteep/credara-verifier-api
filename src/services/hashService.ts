import { createHash } from "node:crypto";
import type { Certificate, CertificateHashInput } from "../types/certificate";

const normalize = (value: string): string => value.trim().toLowerCase();

export const buildHashPayload = (input: CertificateHashInput): CertificateHashInput => ({
  certificateId: normalize(input.certificateId),
  issuerId: normalize(input.issuerId),
  examTitle: normalize(input.examTitle),
  resultStatus: normalize(input.resultStatus),
  issuedAt: input.issuedAt.trim()
});

export const generateProofHash = (input: CertificateHashInput): string => {
  const payload = buildHashPayload(input);

  return createHash("sha256").update(JSON.stringify(payload)).digest("hex");
};

export const certificateHashInput = (certificate: Certificate): CertificateHashInput => ({
  certificateId: certificate.certificateId,
  issuerId: certificate.issuerId,
  examTitle: certificate.examTitle,
  resultStatus: certificate.resultStatus,
  issuedAt: certificate.issuedAt
});
