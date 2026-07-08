import type { Issuer } from "../types/issuer";
import { credentialStore } from "../storage/memoryStore";
import type { CredentialStore } from "../storage/store";

export class IssuerService {
  constructor(private readonly store: CredentialStore = credentialStore) {}

  async listIssuers(): Promise<Issuer[]> {
    // TODO: Add issuer authentication and role-aware issuer management.
    return this.store.listIssuers();
  }
}

export const issuerService = new IssuerService();
