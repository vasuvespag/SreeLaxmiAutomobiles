# Sree Laxmi Automobiles — Vercel Cloud Application

A fresh Next.js 16 + React 19 + TypeScript implementation intended for Vercel, MongoDB Atlas and private Vercel Blob. Use Node.js 22 or later. The app is structured as one Next.js project: responsive web UI and server-side API routes deploy together.

## Included modules

Dashboard; Joining & Enquiries; Bookings; Place Order; Sales & Invoices; Quotations; Daily Movement; Price & Product Lookup; Price Lists; Fitment Chart; Purchases; Suppliers; Workshop Services; Workers & Attendance; Retread Management; Other Products; Customer Accounts; Cash Book & Expenses; Bank Statements; GST & Returns; E-way Bills; Leads & Follow-ups; Marketing; Video Studio; Mascot & Brand Assets; Plain Memos; Administration; System Health; Expense Register; Monthly Stock; Bank Reconciliation; HSN & Tax Master; GST Audit; Month-End Closing; Order Portals; Bill Copies & Documents; Backup & Data; Attendance; Targets & Alerts.

## UI restoration

The Next.js interface has been restyled to follow the original Jagan Tyre Shop / Sree Laxmi Automobiles frontend design language: near-black workspace, charcoal panels, yellow primary actions, Cabinet Grotesk and IBM Plex Sans typography, compact left navigation, and the original automotive login wallpaper. The current Next.js module pages and MongoDB/API architecture remain in place; this is a visual-layer restoration, not a port of every legacy React/FastAPI business workflow.

## Deploy to Vercel

1. Create a MongoDB Atlas cluster. Create a database user and allow network access from Vercel. For production, use Atlas network access guidance and least-privilege credentials.
2. Create a **private** Vercel Blob store in the Vercel project (SDK v2.3+; Vercel uses OIDC for connected stores).
3. Push this folder to a new GitHub repository and import it into Vercel (Framework Preset: Next.js; Root Directory: `.`).
4. Add the environment variables from `.env.example` in Vercel Project Settings → Environment Variables:
   - `MONGODB_URI`
   - `MONGODB_DB=sree_laxmi_automobiles`
   - `AUTH_SECRET` (generate a cryptographically random secret, 32+ characters)
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD` (strong unique password; bcrypt hash is also supported)
   - `BLOB_READ_WRITE_TOKEN` (optional when the Vercel Blob store is connected to the project and OIDC is configured)
5. Deploy. The first login uses the administrator credentials configured in environment variables.
6. Add `sreelaxmiautomobiles.com` and `www.sreelaxmiautomobiles.com` under Vercel Project → Settings → Domains. Apply the exact DNS records Vercel displays in Hostinger DNS Zone. Do not guess IP/CNAME values; Vercel may provide different values per project.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Data model and current implementation scope

Each business module uses its own MongoDB collection named `module_<module-id>`. The generic CRUD layer supports create, read, update, delete, search and CSV export. Dashboard KPIs are calculated from records entered in the new schema. The UI includes responsive navigation, record forms, searchable tables and charts.

This is a fresh cloud foundation and a functional module-record management baseline, not yet a field-for-field reproduction of every specialised legacy workflow. Complex legacy behaviours (GST calculations/return formats, bank reconciliation rules, retread costing, invoice numbering/printing, role matrix, Tally integration, AI video services, WhatsApp and other integrations) require the original database export, Excel templates, configuration and acceptance tests to port accurately. Do not use the starter as the sole production accounting system until those workflows are validated.

## Migration plan

1. Take a full MongoDB `mongodump` from the current application and a separate copy of the NAS Excel/document directory. Keep the source untouched.
2. Restore the dump into a separate Atlas staging database first. Do not restore with `--drop` into a database containing live new records.
3. Inspect collection names and representative documents, then update `scripts/migrate-legacy.mjs` mappings and field transforms to match the real export. Its included collection mappings are examples only.
4. Import Excel data through the module import action. It reads the first worksheet and normalizes common headers; complex multi-sheet workbooks and specialised tax/stock sheets still require reviewed field mappings. Preserve original workbooks as archived source files.
5. Upload documents to Vercel Blob and store returned blob paths/URLs in mapped MongoDB records. Confirm access/privacy settings before uploading sensitive customer/bank documents.
6. Use `scripts/upload-legacy-files.mjs` to archive a copied NAS folder into private Vercel Blob storage (requires `BLOB_READ_WRITE_TOKEN` and `MONGODB_URI`). The script checks SHA-256 hashes to skip duplicate files and never modifies the source folder.
7. Reconcile counts, invoice totals, customer balances, stock quantities, GST totals and opening balances with the source system. Run parallel validation before cutover.
8. Keep a read-only backup of the old system until the business owner signs off.

## Security and operational notes

- Never commit `.env.local` or credentials. Rotate any credential that has ever been pasted into source code or chat.
- Configure strong administrator credentials and a unique `AUTH_SECRET`.
- The starter uses a single environment-configured admin login. A multi-user role/permission system and password reset flow are not yet implemented.
- Configure automated MongoDB Atlas backups and export periodic off-platform backups. Vercel deployments are not database backups.
- Vercel Blob upload endpoint has a 25 MB application-level file limit in this starter.
- File uploads are stored in private Blob and tracked in MongoDB with a protected download endpoint. They are tagged by module; per-record attachment linking is still to be added.
- Verify Vercel plan, region, function duration, Blob and Atlas costs before production. `bom1` is selected for Mumbai-region deployment; confirm service availability for your account.
