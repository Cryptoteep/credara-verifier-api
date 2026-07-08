import dotenv from "dotenv";

import packageJson from "../../package.json";

dotenv.config();

const parseBoolean = (value: string | undefined, fallback: boolean): boolean => {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === "true";
};

export const env = {
  port: Number(process.env.PORT ?? 4200),
  mockMode: parseBoolean(process.env.CREDARA_API_MOCK_MODE, true),
  defaultNetwork: process.env.CREDARA_DEFAULT_NETWORK ?? "testnet",
  version: packageJson.version
};
