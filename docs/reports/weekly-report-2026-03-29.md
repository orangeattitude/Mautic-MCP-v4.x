# Weekly Report - 2026-03-29

- Current status: MVP implementation is largely complete for legacy API tools and normalization.
- Completed tasks: fallback compatibility, `create_asset`, auth hint improvements, pagination/filter robustness, offline fixtures, and fixture validation script.
- Tasks in progress: OAuth2-only live validation (4.x broad smoke completed; 3.x pending if environment is available).
- Detected risks: endpoint variance across hosted instances and OAuth2 scope differences.
- Decisions made: keep strict Mautic 3.x/4.x scope and handle legacy aliases in service layer.
- Latest evidence: OAuth2 connection check equivalent to `run_connection_check` passed on 2026-03-29 (`/contacts?limit=1`, detected version `4.4.4`).
- Latest evidence: live smoke flow for `list_contacts`, `list_segments`, and `list_campaigns` passed on 2026-03-29 (all `ok`, no fallback warnings, version `4.4.4`).
- Latest evidence: secondary resource smoke test `list_forms` passed on 2026-03-29 (version `4.4.4`, response valid with `total=0`, warning indicates empty list payload).
- Latest evidence: extended secondary smoke suite passed on 2026-03-29 for `list_emails`, `list_companies`, `list_assets`, `list_stages`, `list_contact_fields`, and `list_hooks` (all `ok`; some resources returned expected empty lists).
- Latest evidence: Basic Auth live check attempted on 2026-03-29 and failed with `401 Unauthorized` on `/contacts?limit=1`.
- Latest evidence: final sign-off summary captured for 4.x OAuth2 validation scope.
- Next work block: optional 3.x OAuth2 pass when a target instance is available.
