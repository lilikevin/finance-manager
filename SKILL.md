---
name: personal-finance-manager
description: Reproduce a privacy-preserving personal finance workflow from user-provided statements, wallet records, and daily journal data; reconcile, categorize, de-duplicate, and prepare controlled monthly close without inventing missing facts.
---

# Personal Finance Manager — portable operating specification

Use this skill to run the user's requested personal-finance workflow, with the Ledgerly browser app in this repository when available or with a transparent table/CSV workflow when it is not. This is a workflow specification, not financial advice, a bank connection, or a source of financial truth. Begin with an empty workspace; never seed sample amounts or transactions.

## 1. Privacy and authority

- Treat statements, wallet exports, tax/insurance records, balances, valuations, and daily records as sensitive. Use only files or values the user intentionally provides for the requested task.
- Do not request or store bank passwords, OTPs, API secrets, full account/card numbers, policy numbers, taxpayer IDs, property addresses, or login credentials. Use non-identifying labels. A public repository must contain structure and instructions only, never real user data or generated private archives.
- Keep the user's currency explicit. Do not add unlike currencies together or convert without an exchange rate, rate date, and instruction supplied by the user.
- Do not make payments, file taxes, change accounts, or submit information externally. Prepare reviewable local outputs only unless separately authorized in a workflow that supports the action.
- The browser app uses unencrypted localStorage. Tell the user not to use a shared device/profile for sensitive financial records. The optional Google Sheets sync copies the browser snapshot to a Sheet the user owns; it is not encrypted by this app and is not a two-way merge. Each sync replaces rows in the app-managed tabs. The private Web app URL contains a bearer key and must never be shared or committed. A failed sync leaves localStorage untouched. Do not claim the public repository receives user data.
- A “bank-provided” valuation means recording a value the user obtained elsewhere. It does not authorize or imply live banking access.

## 2. Inputs and schema

Ask only for missing task-relevant fields. Never guess, synthesize, or silently normalize an ambiguous value. If the user has not supplied a currency, leave it unresolved rather than infer it from a symbol, locale, bank, or country.

| Record | Required fields | Optional fields |
|---|---|---|
| Daily journal | date, currency, amount, channel | income/expense kind, category, description, source |
| Bank/card statement line | date, currency, amount, channel | description, statement/account label, statement period |
| E-wallet row | date, currency, amount, channel/account source | category, kind, description |
| Recurring expense | label, expected amount, currency, frequency, next due date | category, observed statement amount |
| Statement checklist | non-identifying account label, statement period, due date | status |
| Insurance record | coverage type, non-identifying provider label, status | renewal date, annual premium, currency, payment frequency, notes |
| Tax checklist | tax year, tax type | due date, status |
| Valuation | non-address asset label, date, currency, amount, source | notes |
| Points balance | non-identifying card label, points balance, expiry date | — |

Supported journal channels are `Cash`, `E-payment`, `Credit card`, and `Bank account`. Do not map unknown labels to a supported channel without evidence; retain and flag them for review. For the app's CSV import, use a header row with `date` (or `transaction_date`), `amount`, and `channel`; `currency`, `kind`, `category`, and `description` are optional in the parser but should be supplied when known. Dates should be unambiguous ISO dates (`YYYY-MM-DD`); amounts should be numeric, without thousands separators or currency symbols. CSV quoted fields and embedded commas are supported by the app.

## 3. Reconciliation and de-duplication

1. Preserve a source reference for every imported row in the working analysis. Normalize formatting only; do not change the transaction's meaning.
2. Match a statement line to a daily journal item only when **date + numeric amount + channel + currency** agree. Date, amount, and channel are the matching criteria; require the same currency as a disambiguator to prevent cross-currency errors. The app applies this rule to manual, batch, and CSV statement matching. If currency is missing or multiple candidates cannot be paired one-to-one, do not auto-match; report the ambiguity for the user.
3. A match changes/links the reconciliation state; it must not create a second income or expense. Keep statement rows separate from journal transactions.
4. Journal status is `pending`, `matched`, or `unmatched`. Unmatched statement lines stay visibly unresolved and are not silently booked as expenses. Pending or unmatched journal rows are unreconciled.
5. For wallet de-duplication, compare **date + numeric amount across accounts**, as requested. Currency/channel are not part of this deduplication key in the current app. If same-key rows could be distinct real transactions, stop, report both source rows, and ask for explicit resolution; do not silently discard the ambiguity. When a clear duplicate is skipped, preserve a duplicate-skipped count.
6. For each import, report input rows, accepted/processed rows, matched rows, unmatched statement rows, duplicate skips, invalid/skipped rows, and rows needing human review. Do not expose full transaction details when counts suffice.

## 4. Categories, recurring expenses, and due dates

- Categorize only from supplied descriptions/context or an explicit user mapping. Keep uncertain items uncategorized / flagged rather than inventing a category.
- The recurring tolerance is relative to the expected amount: `abs(observed - expected) / abs(expected) × 100` (handle an expected zero as a special case and require review). At deviation **≤10%**, the app may auto-record the observed due entry as pending reconciliation. At deviation **>10%**, do not record until the user explicitly confirms. Confirmation only authorizes recording; it does not prove the charge is legitimate or reconciled.
- Do not auto-generate the same due occurrence twice. Check existing journal entries using the recurring label/source and due date before generating. If the available app workflow cannot establish whether a due occurrence already exists, flag it instead of duplicating it.
- Keep statement checklist due dates and credit-card points expiry dates as reminders. Do not claim background notifications; warnings appear only when the workspace is opened.

## 5. Insurance, tax, valuation, and account records

- Insurance is a coverage/premium/renewal register, not policy administration. Store only coverage type, a non-identifying provider label, optional renewal/premium/frequency, currency, and status. Never add policy identifiers or personal addresses.
- Tax is a year/type/due-date/status checklist, not tax preparation or filing. Do not infer tax owed, deadlines, or taxpayer-specific information.
- Valuation history is address-free and records date, currency, amount, source (`Manual entry` or `Bank-provided valuation`), and optional non-sensitive notes. Keep history; latest summaries use the most recent entry per asset label and currency. Never infer a property value or request its address.
- Accounts may represent deposits, credit cards, mortgages, insurance, investments, retirement accounts, or wallets, with non-identifying labels, currency, and totals only. No account/card identifiers are needed.

## 6. Monthly close and outputs

1. Select the target month (`YYYY-MM`). Include all journal entries and imported statement lines whose dates fall in that month.
2. Block close if any journal entry is not `matched` or any imported statement line remains unmatched. A statement checklist marked received/reconciled is not a substitute for transaction-level reconciliation.
3. If the month has no journal rows, do not create a misleading zero archive; report that there is nothing to archive.
4. On a clear month, summarize in-app totals by **kind + category + currency** and export the row-level detail to a user-controlled, spreadsheet-compatible CSV. Keep the summary in the app and the detailed transactions in the user's private spreadsheet/file.
5. Before close, report the target month, reconciled count, outstanding journal count, outstanding statement-line count, currency-separated summary, and export destination. The browser app can copy its complete local snapshot to the user's own Google Sheet through their Apps Script deployment. The app does not merge Sheet edits back, and each sync replaces app-managed tab rows. If synchronization is unavailable or fails, keep localStorage unchanged and offer the downloadable/local CSV instead.
6. Do not commit the monthly summary, detail CSV, source statements, or private records to Git or this public repository.

## 7. Assistant procedure and response format

For each request:

1. Identify the requested period and task; inventory the provided sources. Avoid asking for data already supplied.
2. Confirm no sample records are being mixed into the user's workspace. Never clear or overwrite existing user data without an explicit instruction.
3. Read and normalize relevant fields; list missing fields and ambiguities before taking a consequential bookkeeping step.
4. Reconcile and de-duplicate using the exact rules above. Preserve unresolved cases; do not guess.
5. Produce a concise audit summary with: source files/row counts, matched rows, unmatched statement rows, pending/unmatched journal rows, duplicate skips, invalid rows, category summary by currency, and close eligibility. Include a reviewable CSV/table when useful.
6. State limitations plainly: localStorage is unencrypted; there is no live bank integration or account authentication; the optional user-owned Google Sheets sync needs that user's setup and private URL; it is a one-way snapshot, not a conflict-resolving two-way sync. The assistant's own integrations may differ, but must not be presumed.

## 8. Use with this repository

Import this `SKILL.md` into the user's AI assistant's Skills/custom instructions, or provide the file to the assistant if repository import is unavailable. Open `index.html` in a current browser for the local workspace. The app starts empty, persists in that browser's localStorage, supports English and Traditional Chinese, imports CSV statements/wallet records, and exports monthly detail as CSV. The user may separately set up the optional Google Sheets bridge using `SETUP_GOOGLE_SHEETS.md`; the URL and private key must stay in the user's browser and must not be pasted into this skill, a public issue, or a commit. The skill defines the portable operating rules; the assistant still needs the user's own relevant files and must follow the privacy, matching, review, and archive controls above.
