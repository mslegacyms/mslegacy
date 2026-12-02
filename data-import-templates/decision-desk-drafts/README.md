# Decision Desk draft imports (prepared 2 Dec 2026)

Three draft listings prepared from the owner's developer folders: Prestige Avon, Godrej Woods, TVS Emerald Altura.

- Every row is `public_visibility = draft`, `pending_verification`, `pending_permission`. Nothing here publishes a listing.
- Load through the existing CRM **Data Import** screen only after the owner has approved the facts and images.
  Release happens only through **Publishing Review** (founder/administrator), as before.
- `developer_id` / `project_id` use the template's identity keys (`dev-prestige`, `proj-prestige-avon`, …).
  Prestige Group and Godrej Properties already exist in the catalogue and must be matched, not re-created.
  TVS Emerald is the only new developer row.
- Before importing, check the production catalogue for an existing row with the same `slug`.
- These files are generated from `src/lib/data/decisionDeskDrafts.ts`; edit the source and regenerate rather than editing by hand.
