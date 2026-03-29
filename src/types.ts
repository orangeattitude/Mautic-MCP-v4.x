export type AuthMode = "basic" | "oauth2";

export interface AppConfig {
  baseUrl: string;
  apiBaseUrl: string;
  authMode: AuthMode;
  username?: string;
  password?: string;
  clientId?: string;
  clientSecret?: string;
  tokenEndpoint?: string;
  oauth2GrantType: "client_credentials" | "password";
  timeoutMs: number;
  insecureTls: boolean;
}

export interface MauticVersionInfo {
  rawVersion: string;
  major: number;
  minor: number;
  patch: number;
  source: "header" | "fallback";
}

export interface MauticCapabilities {
  supportsBasicAuth: boolean;
  supportsOAuth2: boolean;
  supportsContacts: boolean;
  supportsSegments: boolean;
  supportsCampaigns: boolean;
  supportsEmails: boolean;
  supportsForms: boolean;
  supportsCompanies: boolean;
  supportsAssets: boolean;
  supportsStages: boolean;
  supportsContactFields: boolean;
  supportsHooks: boolean;
}

export interface ListResult<T = unknown> {
  items: T[];
  total: number;
  page?: number;
  offset?: number;
  warnings: string[];
  sourceVersion?: string;
}

export interface StandardError {
  code: string;
  message: string;
  details?: unknown;
  hint?: string;
}

export interface CheckResult {
  timestamp: string;
  ok: boolean;
  version: string;
  endpoint: string;
  message: string;
}
