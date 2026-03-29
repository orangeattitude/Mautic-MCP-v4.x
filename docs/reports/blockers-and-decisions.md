# Blockers and Decisions Report

## Current Blockers

- Live integration tests are pending until stable Mautic 3.x and 4.x environments are available.
- OAuth2 runtime validation requires real client credentials and tenant-specific scopes.
- Asset upload variants differ by deployment and are not yet standardized in fixtures.

## Key Decisions

- Keep MCP vocabulary canonical (`contact`) and absorb legacy differences in the API layer.
- Use endpoint fallback only for endpoint-missing classes of errors (`404`, `405`, `501`).
- Keep unsupported Mautic 7 features out of scope by design.
- Separate offline fixture checks from live endpoint/auth checks to unblock development.

## Risk Mitigation

- Add fixture-based regression checks for all list-normalized resources.
- Maintain compatibility matrix and phase report updates as implementation evolves.
- Keep warning messages explicit when fallback endpoints are used.
