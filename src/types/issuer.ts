export type IssuerStatus = "active" | "inactive";

export interface Issuer {
  id: string;
  name: string;
  walletAddress: string;
  status: IssuerStatus;
  issuedCertificates: number;
  createdAt: string;
}
