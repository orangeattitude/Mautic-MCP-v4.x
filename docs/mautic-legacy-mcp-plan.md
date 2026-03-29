# Mautic Legacy MCP Plan

## Objective

Build an MCP compatible with Mautic 3.x and 4.x using the classic REST API at `/api/*`, with authentication via `Basic Auth` and `OAuth2`, while excluding features that depend on Mautic 7.

## Principles

- Prioritize compatibility with Mautic 3.x and 4.x
- Use canonical MCP vocabulary: `contact`, not `lead`
- Register tools dynamically based on detected capabilities
- Normalize responses and errors so the MCP stays consistent
- Explicitly exclude Mautic 7 / API v2 / Hydra endpoints

## Reference Sources

- `5.x` docs as the main structural baseline
- legacy/`3.x` docs as the compatibility reference
- `Cbrown35/mantic-MCP` as an MCP ergonomics reference, not as a direct compatibility base

## MVP Scope

### Included

- Contacts
- Segments
- Campaigns
- Basic emails
- Forms
- Companies
- Basic assets
- Stages
- Contact fields
- Hooks/Webhooks
- Readable progress and compatibility reporting

### Excluded

- Projects
- API v2 / Hydra
- Campaign clone/export/import
- Reply tracking
- New Mautic 7 analytics
- Features not validated in 3.x/4.x

## Authentication

### Supported

- Basic Auth
- OAuth2

### Not included in v1

- OAuth1a

## Proposed Architecture

### Configuration

- Environment variables for base URL, auth mode, and credentials
- Early validation of configuration

### Auth Layer

- Shared `AuthStrategy`
- `BasicAuthStrategy`
- `OAuth2Strategy`

### API Layer

- Base HTTP client
- Version detector
- Capability detector
- Endpoint map by resource
- Response normalizer
- Error normalizer

### Tools Layer

- Tools grouped by domain
- Conditional registration based on version/capabilities
- Consistent, easy-to-read output

## Expected Capabilities

- `supports_basic_auth`
- `supports_oauth2`
- `supports_contacts`
- `supports_segments`
- `supports_campaigns`
- `supports_emails`
- `supports_forms`
- `supports_companies`
- `supports_assets`
- `supports_stages`
- `supports_contact_fields`
- `supports_hooks`

## MVP Resources

### Contacts

- create
- get
- search
- update
- delete

### Segments

- list
- create
- get contacts
- add contact

### Campaigns

- list
- get
- create
- add contact

### Emails

- list
- get
- create
- send when the endpoint is stable

### Forms

- list
- get
- submissions

### Companies

- list
- create
- add contact

### Assets

- list
- get
- create if the endpoint is validated

### Stages

- list
- change contact stage

### Contact Fields

- list
- create

### Hooks

- list
- create

## Normalization

### Responses

All list responses should expose:

- `items`
- `total`
- `offset` or `page`
- `source_version`
- `warnings`

### Errors

All errors should expose:

- `code`
- `message`
- `details`
- `hint`

## Phases

### Phase 1 - Foundation

- Project structure
- Configuration
- Auth layer
- Base API client

### Phase 2 - Compatibility

- Version detector
- Capability detector
- Legacy aliases (`lead -> contact`, etc.)

### Phase 3 - Core Tools

- Contacts
- Segments
- Campaigns

### Phase 4 - Expansion

- Emails
- Forms
- Companies
- Assets
- Stages
- Fields
- Hooks

### Phase 5 - Robustness

- Error handling
- Pagination
- Unsupported-tool messaging
- Edge case coverage

### Phase 6 - Validation

- Mautic 3.x fixtures
- Mautic 4.x fixtures
- Smoke tests
- Final compatibility matrix

## Reporting

It is essential that progress and compatibility remain easy to read.

### Progress Report

Generate updates per phase with:

- status
- completed work
- blockers
- technical decisions
- next step

### Compatibility Report

Maintain a matrix per tool:

- compatible with 3.x
- compatible with 4.x
- requires fallback
- unsupported

### Validation Report

For each block:

- auth validated
- endpoints tested
- responses normalized
- errors handled
- compatibility notes

## Ready-to-Build Criteria

- MVP scope closed
- Auth strategy defined
- Architecture approved
- Implementation order approved
- Reporting format approved
