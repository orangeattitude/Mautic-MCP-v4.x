import type { CheckResult, MauticCapabilities, MauticVersionInfo } from "./types.js";

const compatibilityMatrix = {
  contacts: { mautic3: "yes", mautic4: "yes", notes: "Core stable endpoint family" },
  segments: { mautic3: "yes", mautic4: "yes", notes: "Wrapper names can vary (list/lists)" },
  campaigns: { mautic3: "yes", mautic4: "yes", notes: "Core endpoints supported" },
  emails: { mautic3: "yes", mautic4: "yes", notes: "Send endpoint can vary by config" },
  forms: { mautic3: "yes", mautic4: "yes", notes: "Submissions endpoint available" },
  companies: { mautic3: "yes", mautic4: "yes", notes: "Core endpoint family" },
  assets: { mautic3: "yes", mautic4: "yes", notes: "Asset create/upload depends on setup" },
  stages: { mautic3: "yes", mautic4: "yes", notes: "Stable stage endpoints" },
  contact_fields: { mautic3: "yes", mautic4: "yes", notes: "Fields endpoint under /fields/contact" },
  hooks: { mautic3: "yes", mautic4: "yes", notes: "Path is /hooks in classic API" },
  projects: { mautic3: "no", mautic4: "no", notes: "Mautic 7 only (API v2)" }
} as const;

export function getCompatibilityMatrix() {
  return compatibilityMatrix;
}

export function buildStatusReport(input: {
  version: MauticVersionInfo;
  capabilities: MauticCapabilities;
  lastCheck: CheckResult | null;
}) {
  return {
    generatedAt: new Date().toISOString(),
    target: "mautic-legacy-3x-4x",
    version: input.version,
    capabilities: input.capabilities,
    lastConnectionCheck: input.lastCheck
  };
}
