# Final Compatibility Matrix (Current Build)

| Tool group | Mautic 3.x | Mautic 4.x | Requires fallback | Notes |
| --- | --- | --- | --- | --- |
| contacts | yes | yes | sometimes | `contacts` with legacy `leads` fallback |
| segments | yes | yes | sometimes | `segments` with legacy `lists/list` wrappers |
| campaigns | yes | yes | no | classic endpoints supported |
| emails | yes | yes | no | send behavior can depend on instance config |
| forms | yes | yes | no | submissions endpoint included |
| companies | yes | yes | no | stable endpoint family |
| assets | yes | yes | no | create tool included; upload variants pending live validation |
| stages | yes | yes | no | stable stage endpoints |
| contact fields | yes | yes | no | `/fields/contact` |
| hooks | yes | yes | sometimes | `/hooks` with legacy `/hook` fallback |
| projects | no | no | n/a | excluded (Mautic 7 API v2 scope) |

This matrix reflects implementation and fixture-based validation in this repository. Live instance validation remains required for final production sign-off.
