import { AxiosHeaders, type InternalAxiosRequestConfig } from "axios";
import type { AuthStrategy } from "./strategy.js";

export class BasicAuthStrategy implements AuthStrategy {
  private readonly token: string;

  constructor(username: string, password: string) {
    this.token = Buffer.from(`${username}:${password}`).toString("base64");
  }

  async configureRequest(request: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> {
    const headers = AxiosHeaders.from(request.headers);
    headers.set("Authorization", `Basic ${this.token}`);
    request.headers = headers;
    return request;
  }
}
