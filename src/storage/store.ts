import type { AnalyticsSummary } from "../types/analytics";
import type { Certificate } from "../types/certificate";
import type { Issuer } from "../types/issuer";

export interface CredentialStore {
  listCertificates(): Promise<Certificate[]>;
  getCertificateById(id: string): Promise<Certificate | undefined>;
  getCertificateByCertificateId(certificateId: string): Promise<Certificate | undefined>;
  listIssuers(): Promise<Issuer[]>;
  getAnalyticsSummary(): Promise<AnalyticsSummary>;
}
