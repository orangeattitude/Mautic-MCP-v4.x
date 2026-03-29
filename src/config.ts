import { z } from "zod";
import type { AppConfig, AuthMode } from "./types.js";

const envSchema = z.object({
  MAUTIC_BASE_URL: z.string().min(1),
  MAUTIC_AUTH_MODE: z.enum(["basic", "oauth2"]),
  MAUTIC_USERNAME: z.string().optional(),
  MAUTIC_PASSWORD: z.string().optional(),
  MAUTIC_CLIENT_ID: z.string().optional(),
  MAUTIC_CLIENT_SECRET: z.string().optional(),
  MAUTIC_TOKEN_ENDPOINT: z.string().optional(),
  MAUTIC_OAUTH2_GRANT_TYPE: z.enum(["client_credentials", "password"]).optional(),
  MAUTIC_TIMEOUT_MS: z.string().optional(),
  MAUTIC_INSECURE_TLS: z.string().optional()
});

function normalizeBaseUrl(baseUrl: string): { baseUrl: string; apiBaseUrl: string } {
  const trimmed = baseUrl.trim().replace(/\/+$/, "");
  const apiBaseUrl = trimmed.endsWith("/api") ? trimmed : `${trimmed}/api`;
  return { baseUrl: trimmed, apiBaseUrl };
}

function assertAuthConfig(mode: AuthMode, data: z.infer<typeof envSchema>): void {
  if (mode === "basic") {
    if (!data.MAUTIC_USERNAME || !data.MAUTIC_PASSWORD) {
      throw new Error("Basic auth requires MAUTIC_USERNAME and MAUTIC_PASSWORD");
    }
    return;
  }

  if (!data.MAUTIC_CLIENT_ID || !data.MAUTIC_CLIENT_SECRET || !data.MAUTIC_TOKEN_ENDPOINT) {
    throw new Error(
      "OAuth2 requires MAUTIC_CLIENT_ID, MAUTIC_CLIENT_SECRET, and MAUTIC_TOKEN_ENDPOINT"
    );
  }
}

export function loadConfig(): AppConfig {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(`Invalid environment configuration: ${parsed.error.message}`);
  }

  const data = parsed.data;
  const { baseUrl, apiBaseUrl } = normalizeBaseUrl(data.MAUTIC_BASE_URL);
  const authMode = data.MAUTIC_AUTH_MODE;

  assertAuthConfig(authMode, data);

  const timeoutMs = Number(data.MAUTIC_TIMEOUT_MS ?? "30000");
  if (!Number.isFinite(timeoutMs) || timeoutMs < 1000) {
    throw new Error("MAUTIC_TIMEOUT_MS must be a number >= 1000");
  }

  return {
    baseUrl,
    apiBaseUrl,
    authMode,
    username: data.MAUTIC_USERNAME,
    password: data.MAUTIC_PASSWORD,
    clientId: data.MAUTIC_CLIENT_ID,
    clientSecret: data.MAUTIC_CLIENT_SECRET,
    tokenEndpoint: data.MAUTIC_TOKEN_ENDPOINT,
    oauth2GrantType: data.MAUTIC_OAUTH2_GRANT_TYPE ?? "client_credentials",
    timeoutMs,
    insecureTls: data.MAUTIC_INSECURE_TLS === "true"
  };
}
