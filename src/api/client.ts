import https from "node:https";
import axios, { AxiosError, type AxiosInstance, type AxiosRequestConfig, type InternalAxiosRequestConfig } from "axios";
import { BasicAuthStrategy } from "../auth/basic.js";
import { OAuth2Strategy } from "../auth/oauth2.js";
import type { AuthStrategy } from "../auth/strategy.js";
import { detectVersionFromHeaders } from "./version.js";
import type { AppConfig, MauticVersionInfo, StandardError } from "../types.js";

export class MauticApiClient {
  private readonly axiosClient: AxiosInstance;
  private readonly auth: AuthStrategy;
  private cachedVersion: MauticVersionInfo | null = null;

  constructor(private readonly config: AppConfig) {
    this.auth = this.buildAuthStrategy();

    this.axiosClient = axios.create({
      baseURL: config.apiBaseUrl,
      timeout: config.timeoutMs,
      httpsAgent: new https.Agent({
        rejectUnauthorized: !config.insecureTls
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    });

    this.axiosClient.interceptors.request.use(async (request: InternalAxiosRequestConfig) => {
      return this.auth.configureRequest(request);
    });
  }

  async detectVersion(): Promise<MauticVersionInfo> {
    if (this.cachedVersion) {
      return this.cachedVersion;
    }

    const response = await this.axiosClient.get("/contacts", {
      params: { limit: 1 }
    });

    const version = detectVersionFromHeaders(response.headers);
    this.cachedVersion = version;
    return version;
  }

  async get<T = unknown>(path: string, params?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: "GET", url: path, params: sanitizeParams(params) });
  }

  async post<T = unknown>(path: string, data?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: "POST", url: path, data });
  }

  async patch<T = unknown>(path: string, data?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: "PATCH", url: path, data });
  }

  async delete<T = unknown>(path: string): Promise<T> {
    return this.request<T>({ method: "DELETE", url: path });
  }

  private async request<T>(request: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.axiosClient.request<T>(request);
      return response.data;
    } catch (error) {
      throw normalizeAxiosError(error, this.config.authMode);
    }
  }

  private buildAuthStrategy(): AuthStrategy {
    if (this.config.authMode === "basic") {
      return new BasicAuthStrategy(this.config.username!, this.config.password!);
    }

    return new OAuth2Strategy({
      tokenEndpoint: this.config.tokenEndpoint!,
      clientId: this.config.clientId!,
      clientSecret: this.config.clientSecret!,
      grantType: this.config.oauth2GrantType,
      timeoutMs: this.config.timeoutMs
    });
  }
}

function sanitizeParams(params?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (!params) {
    return undefined;
  }

  const entries = Object.entries(params).filter(([, value]) => {
    if (value === undefined || value === null) {
      return false;
    }

    if (typeof value === "number" && !Number.isFinite(value)) {
      return false;
    }

    if (typeof value === "string" && value.trim() === "") {
      return false;
    }

    return true;
  });

  if (entries.length === 0) {
    return undefined;
  }

  return Object.fromEntries(entries);
}

function normalizeAxiosError(error: unknown, authMode: AppConfig["authMode"]): StandardError {
  if (!(error instanceof AxiosError)) {
    return {
      code: "UNKNOWN",
      message: "Unknown error calling Mautic API",
      details: error,
      hint: "Check server logs for full error details"
    };
  }

  const statusCode = error.response?.status;
  const payload = error.response?.data as Record<string, unknown> | undefined;
  const errorMessage =
    (typeof payload?.error === "string" && payload.error) ||
    (typeof payload?.message === "string" && payload.message) ||
    error.message;

  const authHint =
    authMode === "basic"
      ? "Verify MAUTIC_USERNAME/MAUTIC_PASSWORD and user API permissions"
      : "Verify OAuth2 client credentials, token endpoint, and granted scopes";

  const endpointHint =
    statusCode === 404 || statusCode === 405
      ? "Endpoint may differ in your Mautic version; try legacy-compatible tools"
      : "Verify endpoint and payload";

  return {
    code: `HTTP_${statusCode ?? "UNKNOWN"}`,
    message: errorMessage,
    details: payload,
    hint: statusCode === 401 ? authHint : endpointHint
  };
}
