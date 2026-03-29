import type { AxiosResponseHeaders } from "axios";
import type { MauticVersionInfo } from "../types.js";

function parseVersion(raw: string): MauticVersionInfo {
  const normalized = raw.trim();
  const match = normalized.match(/(\d+)\.(\d+)\.(\d+)/);
  if (!match) {
    return {
      rawVersion: normalized,
      major: 0,
      minor: 0,
      patch: 0,
      source: "fallback"
    };
  }

  return {
    rawVersion: normalized,
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    source: "header"
  };
}

export function detectVersionFromHeaders(headers: AxiosResponseHeaders | Record<string, unknown>): MauticVersionInfo {
  const value = headers["mautic-version"] ?? headers["Mautic-Version"];

  if (typeof value === "string") {
    return parseVersion(value);
  }

  if (Array.isArray(value) && typeof value[0] === "string") {
    return parseVersion(value[0]);
  }

  return {
    rawVersion: "unknown",
    major: 0,
    minor: 0,
    patch: 0,
    source: "fallback"
  };
}
