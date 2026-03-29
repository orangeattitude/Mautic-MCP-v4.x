# Mautic Legacy MCP Phase Reports

## Phase 1 - Foundation

- status: completed
- completed work: configuration validation, auth strategies, API client, shared types, and project structure
- blockers: none
- technical decisions: TypeScript NodeNext, axios-based HTTP client, strategy pattern for auth
- next step: maintainability refinements through compatibility and robustness updates

## Phase 2 - Compatibility

- status: completed
- completed work: version probe and cache, capability flags, dynamic tool registration, and legacy endpoint aliases (`lead/contact`, `list/lists`, `hook/hooks`)
- blockers: no endpoint auto-discovery in runtime; compatibility relies on curated fallback list
- technical decisions: fallback on endpoint-missing errors (`404/405/501`) and warn when fallback path is used
- next step: expand fixture coverage for edge endpoint variations

## Phase 3 - Core Tools

- status: implementation completed, integration validation pending
- completed work: contacts, segments, and campaigns tools with normalized list responses
- blockers: real 3.x and 4.x environments required for end-to-end CRUD validation
- technical decisions: preserve canonical MCP naming (`contact`) while supporting legacy API routes
- next step: execute smoke tests against real instances

## Phase 4 - Expansion

- status: implementation completed, integration validation pending
- completed work: emails, forms, companies, assets, stages, contact fields, and hooks tools
- blockers: asset upload variants depend on host setup and require instance-specific checks
- technical decisions: add `create_asset` as safe baseline and keep upload as follow-up once endpoint contract is validated
- next step: validate secondary resources using 3.x and 4.x fixtures and live endpoints

## Phase 5 - Robustness

- status: completed
- completed work: unified list/error normalization, compatibility warnings, capability-based tool visibility, improved auth hints, and query param sanitization
- blockers: none for code-level robustness; live behavior still depends on target instance configuration
- technical decisions: normalize parsing for numeric pagination fields from strings and numbers
- next step: keep extending fixture-based regression checks

## Phase 6 - Validation

- status: in progress
- completed work: offline fixtures for 3.x/4.x and fixture validation script
- blockers: no automated live test environment connected yet
- technical decisions: separate offline compatibility checks (`validate:fixtures`) from live auth/endpoint checks
- next step: run Basic Auth/OAuth2 smoke checks against real instances and publish final validation report
