import type { AnalyticsSummary } from "../types/analytics";
import type { Certificate } from "../types/certificate";
import type { Issuer } from "../types/issuer";
import { sampleCertificates, sampleIssuers } from "../utils/sampleData";
import type { CredentialStore } from "./store";

export class MemoryCredentialStore implements CredentialStore {
  private readonly certificates: Certificate[];
  private readonly issuers: Issuer[];

  constructor(certificates: Certificate[] = sampleCertificates, issuers: Issuer[] = sampleIssuers) {
    this.certificates = certificates;
    this.issuers = issuers;
  }

  async listCertificates(): Promise<Certificate[]> {
    // TODO: Add pagination before this endpoint is connected to production-sized datasets.
    return [...this.certificates];
  }

  async getCertificateById(id: string): Promise<Certificate | undefined> {
    return this.certificates.find((certificate) => certificate.id === id);
  }

  async getCertificateByCertificateId(certificateId: string): Promise<Certificate | undefined> {
    return this.certificates.find((certificate) => certificate.certificateId === certificateId);
  }

  async listIssuers(): Promise<Issuer[]> {
    return [...this.issuers];
  }

  async getAnalyticsSummary(): Promise<AnalyticsSummary> {
    const totalCertificates = this.certificates.length;
    const validCertificates = this.certificates.filter((certificate) => certificate.status === "valid").length;
    const revokedCertificates = this.certificates.filter((certificate) => certificate.status === "revoked").length;
    const expiredCertificates = this.certificates.filter((certificate) => certificate.status === "expired").length;
    const activeIssuers = this.issuers.filter((issuer) => issuer.status === "active").length;

    return {
      totalCertificates,
      validCertificates,
      revokedCertificates,
      expiredCertificates,
      activeIssuers,
      verificationReadyCount: validCertificates
    };
  }
}

// TODO: Add a PostgreSQL storage adapter that implements CredentialStore.
export const credentialStore = new MemoryCredentialStore();
