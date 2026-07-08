import type { Certificate, CertificateHashInput, CertificateSummary } from "../types/certificate";
import type { CredentialStore } from "../storage/store";
import { credentialStore } from "../storage/memoryStore";
import { generateProofHash } from "./hashService";

export class CertificateService {
  constructor(private readonly store: CredentialStore = credentialStore) {}

  async listCertificates(): Promise<CertificateSummary[]> {
    const certificates = await this.store.listCertificates();
    return certificates.map(toCertificateSummary);
  }

  async getCertificateById(id: string): Promise<CertificateSummary | undefined> {
    const certificate = await this.store.getCertificateById(id);
    return certificate ? toCertificateSummary(certificate) : undefined;
  }

  generateHash(input: CertificateHashInput): string {
    return generateProofHash(input);
  }
}

export const toCertificateSummary = (certificate: Certificate): CertificateSummary => ({
  id: certificate.id,
  certificateId: certificate.certificateId,
  issuerId: certificate.issuerId,
  issuerName: certificate.issuerName,
  examTitle: certificate.examTitle,
  resultStatus: certificate.resultStatus,
  proofHash: certificate.proofHash,
  issuedAt: certificate.issuedAt,
  expiresAt: certificate.expiresAt,
  status: certificate.status
});

export const certificateService = new CertificateService();
