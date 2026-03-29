import axios, { AxiosHeaders, type InternalAxiosRequestConfig } from "axios";
import type { AuthStrategy } from "./strategy.js";

interface OAuth2Token {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
}

interface OAuth2Options {
  tokenEndpoint: string;
  clientId: string;
  clientSecret: string;
  timeoutMs: number;
  grantType: "client_credentials" | "password";
}

export class OAuth2Strategy implements AuthStrategy {
  private readonly options: OAuth2Options;
  private token: OAuth2Token | null = null;
  private refreshInFlight: Promise<void> | null = null;

  constructor(options: OAuth2Options) {
    this.options = options;
  }

  async configureRequest(request: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> {
    await this.ensureValidToken();
    const current = this.token;
    if (!current) {
      throw new Error("OAuth2 token is not available");
    }

    const headers = AxiosHeaders.from(request.headers);
    headers.set("Authorization", `Bearer ${current.accessToken}`);
    request.headers = headers;
    return request;
  }

  private async ensureValidToken(): Promise<void> {
    const now = Date.now();
    if (this.token && this.token.expiresAt > now + 10000) {
      return;
    }

    if (!this.refreshInFlight) {
      this.refreshInFlight = this.fetchToken().finally(() => {
        this.refreshInFlight = null;
      });
    }
    await this.refreshInFlight;
  }

  private async fetchToken(): Promise<void> {
    const body = new URLSearchParams();
    body.set("grant_type", this.options.grantType);
    body.set("client_id", this.options.clientId);
    body.set("client_secret", this.options.clientSecret);

    const response = await axios.post(this.options.tokenEndpoint, body.toString(), {
      timeout: this.options.timeoutMs,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    });

    const expiresIn = Number(response.data?.expires_in ?? 3600);
    const accessToken = response.data?.access_token;
    const refreshToken = response.data?.refresh_token;

    if (!accessToken || typeof accessToken !== "string") {
      throw new Error("OAuth2 token response does not include access_token");
    }

    this.token = {
      accessToken,
      refreshToken: typeof refreshToken === "string" ? refreshToken : undefined,
      expiresAt: Date.now() + Math.max(expiresIn, 30) * 1000
    };
  }
}
