import type { InternalAxiosRequestConfig } from "axios";

export interface AuthStrategy {
  configureRequest(request: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig>;
}
