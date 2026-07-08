import { env } from "../config/env";
import { logger } from "../utils/logger";
import { createApp } from "./app";

const app = createApp();

// TODO: Add deployment setup for managed hosting and environment validation.
// TODO: Integrate this API with Credara Portal once the frontend contract stabilizes.
app.listen(env.port, () => {
  logger.info("Credara Verifier API listening", {
    port: env.port,
    mockMode: env.mockMode,
    network: env.defaultNetwork
  });
});
