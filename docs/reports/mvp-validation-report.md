# MVP Validation Report

Date: 2026-03-29

## Global Status

- Implementation status: complete for planned MVP tool surface (contacts, segments, campaigns, emails, forms, companies, assets, stages, contact fields, hooks).
- Offline validation status: passed (`typecheck`, `build`, fixture normalization checks).
- Live validation status: complete for connected Mautic 4.x instance using OAuth2 (core + secondary list smoke); 3.x OAuth2 remains optional follow-up when an environment is available.

## Validation by Block

| Block | Auth validated | Endpoints tested | Responses normalized | Errors handled | Compatibility notes |
| --- | --- | --- | --- | --- | --- |
| Contacts | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | supports `contacts` + legacy `leads` fallback |
| Segments | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | supports `segments` + legacy `lists/list` wrappers |
| Campaigns | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | classic API endpoints |
| Emails | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | list endpoint validated in live smoke; send behavior can vary by instance |
| Forms | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | submissions included; list smoke returned empty dataset (`total=0`) |
| Companies | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | list smoke returned empty dataset (`total=0`) |
| Assets | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | list endpoint validated; upload variants still require instance-specific checks |
| Stages | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | list smoke returned empty dataset (`total=0`) |
| Contact Fields | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | `/fields/contact` list validated in live smoke |
| Hooks | 4.x oauth2 validated | fixture + code-level + live smoke | yes | yes | list smoke returned empty dataset (`total=0`), no fallback needed |

## Robustness Notes

- Request params are sanitized before sending to API.
- Error hints are auth-mode aware (`basic` vs `oauth2`).
- Pagination values are normalized from numeric or string payload values.
- Fallback endpoint usage is surfaced as warnings.

## Final Sign-Off Summary (4.x OAuth2)

- Scope: OAuth2-only sign-off on connected Mautic `4.4.4` instance.
- Connection check: `/contacts?limit=1` succeeded and version detection matched expected runtime target.
- Core smoke flow: `list_contacts`, `list_segments`, and `list_campaigns` passed in live validation.
- Secondary smoke flow: `list_emails`, `list_forms`, `list_companies`, `list_assets`, `list_stages`, `list_contact_fields`, and `list_hooks` passed in live validation.
- Notes: empty-list warnings for some resources (`forms`, `companies`, `stages`, `hooks`) were expected due to zero records, not endpoint/auth failures.

## Final Sign-Off Checklist

- [x] Define OAuth2 as the only auth mode for current sign-off scope.
- [x] Run `run_connection_check` against Mautic 4.x instance with OAuth2.
- [x] Execute smoke flow for contacts, segments, and campaigns on connected 4.x OAuth2 instance.
- [x] Execute one secondary resource smoke flow on connected 4.x OAuth2 instance (`list_forms`).
- [x] Complete remaining live validation on connected 4.x instance using OAuth2 only (core + secondary list smoke).
- [x] Capture final sign-off summary for connected 4.x OAuth2 validation.
- [ ] Optional: run same smoke set on a 3.x OAuth2 instance when environment access is available.
