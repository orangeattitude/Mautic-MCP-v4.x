import type { ListResult } from "./types.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractArray(payload: Record<string, unknown>, candidateKeys: string[]): unknown[] {
  for (const key of candidateKeys) {
    const value = payload[key];
    if (Array.isArray(value)) {
      return value;
    }
    if (isRecord(value)) {
      const nestedArray = Object.values(value).filter((entry) => isRecord(entry));
      if (nestedArray.length > 0) {
        return nestedArray;
      }
    }
  }
  return [];
}

function parseOptionalNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return undefined;
}

export function normalizeList(
  payload: unknown,
  candidateKeys: string[],
  sourceVersion?: string,
  warnings: string[] = []
): ListResult {
  if (!isRecord(payload)) {
    return {
      items: [],
      total: 0,
      warnings: [...warnings, "Unexpected payload type"],
      sourceVersion
    };
  }

  const items = extractArray(payload, candidateKeys);
  const total = parseOptionalNumber(payload.total) ?? parseOptionalNumber(payload.count) ?? items.length;
  const page = parseOptionalNumber(payload.page);
  const offset = parseOptionalNumber(payload.start) ?? parseOptionalNumber(payload.offset);

  const collectedWarnings = [...warnings];
  if (items.length === 0 && candidateKeys.some((key) => key in payload)) {
    collectedWarnings.push("List payload found but contains no items");
  }

  if (typeof payload.total === "string" && parseOptionalNumber(payload.total) === undefined) {
    collectedWarnings.push("Could not parse total from payload.total");
  }

  return {
    items,
    total,
    page,
    offset,
    warnings: collectedWarnings,
    sourceVersion
  };
}

export function prettyJson(data: unknown): string {
  return JSON.stringify(data, null, 2);
}
