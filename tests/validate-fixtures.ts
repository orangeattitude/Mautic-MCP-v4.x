import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalizeList } from "../src/normalizers.js";
import { getCompatibilityMatrix } from "../src/reports.js";

interface FixturePayload {
  version: string;
  contacts: unknown;
  segments: unknown;
  campaigns: unknown;
  emails: unknown;
  forms: unknown;
  companies: unknown;
  assets: unknown;
  stages: unknown;
  contactFields: unknown;
  hooks: unknown;
}

function readFixture(path: string): FixturePayload {
  const raw = readFileSync(path, "utf8");
  return JSON.parse(raw) as FixturePayload;
}

function runListNormalizationChecks(label: string, fixture: FixturePayload): void {
  const checks = [
    { payload: fixture.contacts, keys: ["contacts", "leads", "items"], minItems: 2 },
    { payload: fixture.segments, keys: ["segments", "lists", "list", "items"], minItems: 1 },
    { payload: fixture.campaigns, keys: ["campaigns", "items"], minItems: 1 },
    { payload: fixture.emails, keys: ["emails", "items"], minItems: 1 },
    { payload: fixture.forms, keys: ["forms", "items"], minItems: 1 },
    { payload: fixture.companies, keys: ["companies", "items"], minItems: 1 },
    { payload: fixture.assets, keys: ["assets", "items"], minItems: 1 },
    { payload: fixture.stages, keys: ["stages", "items"], minItems: 1 },
    { payload: fixture.contactFields, keys: ["fields", "items"], minItems: 1 },
    { payload: fixture.hooks, keys: ["hooks", "hook", "items"], minItems: 1 }
  ];

  for (const check of checks) {
    const result = normalizeList(check.payload, check.keys, fixture.version);
    assert.ok(result.items.length >= check.minItems, `${label}: expected ${check.minItems}+ items for ${check.keys[0]}`);
    assert.ok(result.total >= result.items.length, `${label}: total must be >= items length for ${check.keys[0]}`);
    assert.equal(result.sourceVersion, fixture.version, `${label}: sourceVersion mismatch for ${check.keys[0]}`);
  }
}

function runCompatibilityMatrixChecks(): void {
  const matrix = getCompatibilityMatrix();
  const expectedKeys = [
    "contacts",
    "segments",
    "campaigns",
    "emails",
    "forms",
    "companies",
    "assets",
    "stages",
    "contact_fields",
    "hooks"
  ];

  for (const key of expectedKeys) {
    assert.ok(key in matrix, `compatibility matrix missing key: ${key}`);
  }
}

function main(): void {
  const mautic3 = readFixture("fixtures/mautic3/api-responses.json");
  const mautic4 = readFixture("fixtures/mautic4/api-responses.json");

  runListNormalizationChecks("mautic3", mautic3);
  runListNormalizationChecks("mautic4", mautic4);
  runCompatibilityMatrixChecks();

  process.stdout.write("Fixture validation passed for Mautic 3.x and 4.x.\n");
}

main();
