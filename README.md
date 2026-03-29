# Mautic Legacy MCP

MCP server focused on compatibility with Mautic 3.x and 4.x.

## Features

- Auth via `Basic Auth` and `OAuth2`
- Version/capability detection for Mautic 3.x and 4.x
- Core marketing tools (contacts, segments, campaigns, emails, forms, companies, assets, stages, contact fields, hooks)
- Readable reporting tools for progress and compatibility checks

## Quick Start

```bash
npm install
cp .env.example .env
npm run build
```

Offline compatibility validation (fixtures):

```bash
npm run validate:fixtures
```

Set MCP server command to:

```json
{
  "command": "node",
  "args": ["/absolute/path/to/build/index.js"],
  "env": {
    "MAUTIC_BASE_URL": "https://your-mautic-instance.com",
    "MAUTIC_AUTH_MODE": "basic",
    "MAUTIC_USERNAME": "api_user",
    "MAUTIC_PASSWORD": "api_password"
  }
}
```

## Environment Variables

- `MAUTIC_BASE_URL` (required)
- `MAUTIC_AUTH_MODE` (required): `basic` or `oauth2`
- `MAUTIC_TIMEOUT_MS` (optional): default `30000`
- `MAUTIC_INSECURE_TLS` (optional): `true` only for local test environments

### Basic Auth

- `MAUTIC_USERNAME` (required)
- `MAUTIC_PASSWORD` (required)

### OAuth2

- `MAUTIC_CLIENT_ID` (required)
- `MAUTIC_CLIENT_SECRET` (required)
- `MAUTIC_TOKEN_ENDPOINT` (required)
- `MAUTIC_OAUTH2_GRANT_TYPE` (optional): `client_credentials` or `password`

## Reporting Tools

- `get_status_report`
- `get_compatibility_matrix`
- `run_connection_check`

## Notes

- Targets classic `/api/*` endpoints.
- Excludes Mautic 7 API v2/Hydra functionality by design.
- Validation reports and phase progress are under `docs/reports/`.
