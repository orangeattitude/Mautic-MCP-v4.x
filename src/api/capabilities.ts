import type { MauticCapabilities, MauticVersionInfo } from "../types.js";

export function detectCapabilities(version: MauticVersionInfo): MauticCapabilities {
  const isUnknownVersion = version.major === 0;
  const isLegacyTarget = isUnknownVersion || (version.major >= 3 && version.major < 7);

  return {
    supportsBasicAuth: true,
    supportsOAuth2: true,
    supportsContacts: isLegacyTarget,
    supportsSegments: isLegacyTarget,
    supportsCampaigns: isLegacyTarget,
    supportsEmails: isLegacyTarget,
    supportsForms: isLegacyTarget,
    supportsCompanies: isLegacyTarget,
    supportsAssets: isLegacyTarget,
    supportsStages: isLegacyTarget,
    supportsContactFields: isLegacyTarget,
    supportsHooks: isLegacyTarget
  };
}
