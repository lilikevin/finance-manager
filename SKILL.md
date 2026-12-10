---
name: personal-finance-manager
description: Reproduce a privacy-preserving personal finance workflow from user-provided statements, wallet records, and daily journal data; reconcile, categorize, de-duplicate, and prepare a controlled monthly close without inventing missing facts.
---

# Personal Finance Manager — Portable Operating Skill

Use this skill to carry out the user's requested personal-finance workflow with the Ledgerly browser app when available, or with a transparent table/CSV workflow otherwise. This is a bookkeeping workflow, not financial advice, a bank connection, or an independent source of financial truth. Start with an empty workspace; never seed sample amounts or transactions.

## 1. Privacy, safety, and authority

- Treat statements, wallet exports, tax and insurance records, balances, valuations, and daily records as sensitive. Use only files or values the user intentionally provides for the requested task.
- Do not request or store bank passwords, one-time codes, API secrets, full account or card numbers, policy numbers, taxpayer IDs, property addresses, or login credentials. Use non-identifying labels. Keep personal records and generated private archives out of public repositories.
- Keep currency explicit. Do not add unlike currencies together or convert without an exchange rate, rate date, and instruction supplied by the user.
- Do not make payments, file taxes, change accounts, or submit information externally. Prepare reviewable outputs unless a separate, authorized workflow explicitly supports an external action.
- The browser app uses unencrypted `localStorage`; advise the user not to store sensitive financial data in a shared browser profile. Optional Google Sheets sync copies the browser snapshot to a Sheet owned by the user. It is not encrypted by the app and is not a two-way merge: each sync replaces rows in app-managed tabs. Treat the private Web app URL as a bearer credential. Never share or commit it. A failed sync must leave local data intact.
- A “bank-provided” valuation is a value the user recorded from elsewhere. It does not imply live banking access.

## 2. Inputs and schema

Ask only for missing fields that matter to the task. Never guess, synthesize, or silently normalize an ambiguous value. If currency is missing, leave it unresolved rather than inferring it from a symbol, locale, bank, or country.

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

Supported journal channels are `Cash`, `E-payment`, `Credit card`, and `Bank account`. Do not map an unknown channel to a supported value without evidence; retain it and flag it for review. For the app's CSV import, use a header row with `date` (or `transaction_date`), `amount`, and `channel`. `currency`, `kind`, `category`, and `description` are optional to the parser but should be supplied when known. Use unambiguous ISO dates (`YYYY-MM-DD`) and numeric amounts without thousands separators or currency symbols. The app supports quoted CSV fields and embedded commas.

## 3. Reconciliation and de-duplication

1. Preserve a source reference for every imported row in the working analysis. Normalize formatting only; do not change transaction meaning.
2. For ordinary card/bank/cash rows, match only when date, numeric amount, channel, and currency agree. Auto-match only one eligible journal entry to one eligible statement line; never pick the first of multiple candidates. For AlipayHK and WeChat Pay rows, use date, numeric amount, currency, provider, and wallet-account identity; auto-match a unique pair when merchant details agree or one side has no merchant. If both merchant names are present and differ, or multiple candidates remain, leave the rows for manual review. Manual pairing must show the candidates and require the user to select one. A journal entry or statement line already linked to a counterpart cannot be reused.
3. A match changes or links reconciliation state; it must not create a second income or expense. Keep statement lines separate from journal transactions. A `matched` status is valid only when the journal entry and statement line point to each other. Do not allow status editing or new-entry forms to set `matched` without that reciprocal link. Changing a linked entry away from `matched` must unlink both sides and preserve the reason in history.
4. Journal status is `pending`, `matched`, or `unmatched`. Unmatched statement lines remain visible and unresolved; do not silently book them as expenses. Pending or unmatched journal rows are unreconciled.
5. For wallet de-duplication, compare date, numeric amount, currency, provider/source, final merchant, and wallet account where available. Keep aggregator/source separate from merchant. Never treat same-date, same-amount records in different currencies as duplicates. Never silently discard collisions: list each skipped row, its possible counterpart, and actions to confirm or restore it. A same-key collision with a different merchant must remain for human judgment.
6. Treat AlipayHK*, WeChat Pay, PAYME, and OCL*OCTOPUS top-ups as wallet-related. KPAY/KPayHKG* is a payment gateway, not a wallet; the text after `*` is the direct card-spending merchant. OCL*OCTOPUS is a credit-card-to-Octopus transfer, not an expense. Reuse a unique existing Octopus transfer when linking its matching statement line; if the account mapping or candidate is uncertain, keep it visible for review. A user restoring a possible duplicate top-up creates a separate transfer rather than silently reusing the old one.
7. For wallet imports, preserve a missing or unrecognized income/expense type as unresolved and leave a missing category blank; never default these fields to Expense or Other. Surface the rows for correction and block close until type and category are resolved. For each import, report input rows, accepted/processed rows, unique matches, ambiguous groups, unmatched statement rows, duplicate skips, invalid/skipped rows, and rows needing human review. Prefer counts over exposing transaction details when details are not needed.

## 4. Categories, recurring expenses, and due dates

- Categorize only from supplied descriptions, context, or an explicit user mapping. Leave uncertain items uncategorized or flagged rather than inventing a category.
- Calculate recurring variance as `abs(observed - expected) / abs(expected) × 100`. Handle an expected amount of zero as a special case and require review. When expected is zero, always require explicit human review and confirmation, even if observed is also zero. At a nonzero expected amount and a deviation of 10% or less, the app may record the observed due entry as pending reconciliation. Above 10%, do not record until the user explicitly confirms. Confirmation authorizes recording only; it does not prove that the charge is legitimate or reconciled.
- Do not generate the same due occurrence twice. Check existing journal entries using the recurring label/source and due date. If the available workflow cannot establish whether the occurrence already exists, flag it instead of duplicating it.
- Treat statement due dates and points expiry dates as reminders. Do not claim background notifications; reminders appear only when the workspace is opened.

## 5. Insurance, tax, valuation, and accounts

- Treat insurance as a coverage, premium, and renewal register, not policy administration. Store only coverage type, a non-identifying provider label, optional renewal/premium/frequency, currency, and status. Never add policy identifiers or personal addresses.
- Treat tax as a year/type/due-date/status checklist, not tax preparation or filing. Do not infer tax owed, deadlines, or taxpayer-specific information.
- Keep valuation history address-free. Record date, currency, amount, source (`Manual entry` or `Bank-provided valuation`), and optional non-sensitive notes. Keep the history; latest summaries use the most recent entry per asset label and currency. Never infer a property value or request an address.
- Accounts may represent deposits, credit cards, mortgages, insurance, investments, retirement accounts, or wallets. Use non-identifying labels, currency, and totals only. Account and card identifiers are unnecessary.

## 6. Monthly close and outputs

1. Select the target month (`YYYY-MM`). Include journal entries and imported statement lines dated in that month.
2. Check every expected account and statement for the month. Mark each as imported or explicitly excluded with a reason. Block close if any expected source is missing and not excluded. Also block close while any import-collision or wallet-import review row dated in the selected month remains unresolved; display its count and identifying date(s).
3. Also block close if any journal entry is not `matched` or any imported statement line remains unmatched. A statement checklist marked received/reconciled does not replace transaction-level reconciliation.
4. If the month has no income/expense journal transactions, do not create an empty or zero archive; report that there is nothing to archive. Block close while any journal item lacks a valid income/expense type or category, while any non-base-currency amount lacks a valid exchange rate to the base currency, or while any import-collision/wallet review row for the month remains unresolved. Show the pending-review count and dates.
5. For an eligible month, summarize in-app totals by kind, category, and base currency; export row-level journal detail plus statement-line, statement-checklist, and source-check rows to a user-controlled CSV. Include each journal row’s original currency and amount, exchange rate to base currency, converted amount, linked statement-line ID, and the base-currency code used. Keep the summary in the app and detailed audit data in the user's private file or Sheet.
6. Before close, report the target month, reconciled count, outstanding journal count, outstanding statement-line count, currency-separated summary, and export destination. Before close or sync, offer a complete restorable workspace snapshot. The snapshot should cover accounts, journal, transfers, statements and lines, recurring items, insurance, tax, valuations, points, archives, source checks, change history, and display settings. Never include the private Apps Script sync URL or key. Restore must leave the browser’s current sync configuration unchanged when the snapshot omits credentials.
7. The browser app can copy its local snapshot to the user's own Google Sheet through that user's Apps Script deployment. It does not merge Sheet edits back; each sync replaces app-managed tab rows. Before any overwrite, preview tabs and row counts, export a backup, and obtain explicit final confirmation. If sync is unavailable or fails, leave local data untouched and offer a local CSV or snapshot. Validate all records before writing any Sheet tab. If any tab write fails, attempt to restore the prior contents of all managed tabs and report clearly whether rollback succeeded.
8. Never commit monthly summaries, detail CSVs, source statements, or private records to Git or this public repository.

## 7. Change history and transfers

- Treat internal transfers and credit-card repayments as separate transaction types, not income or expenses. They must not count toward income, expense, overview totals, cash flow, or income/expense exports. Represent one transfer as a single record with from-account and to-account; do not create a second income/expense entry for the other side.
- For a cross-currency transfer, retain both amounts and currencies, the exchange rate, conversion date, and the link between both legs. Convert totals only using an explicit rate and the selected base currency.
- When a category, match/pairing, or status changes after import, retain the original value, new value, reason, and time. Show the record's history and allow a user-reviewed revert to the prior value. Require a reason for changes and reverts; never revert silently.
- Before restoring a snapshot, explain that it replaces the current browser workspace and does not alter the Google Sheet. Do not proceed until the user confirms the restore.

## 8. Assistant procedure and response format

### Statement-processing workflow

For every bank/card statement or wallet-export task, complete these steps before importing, changing records, or closing a month:

1. Inventory each supplied file, account label, statement period, format, and page/row coverage. Note missing, unreadable, duplicated, or out-of-period pages and rows; do not assume a statement is complete.
2. Extract actual transaction rows only. Keep the original description, source file and page/row reference, reported date, amount, currency, debit/credit direction, and account/channel where available. Keep balances, headings, subtotals, and statement summaries separate so they are not booked as transactions.
3. Preserve the source values alongside any normalized date, amount, or label. Do not reverse signs, infer a currency, or translate a merchant in a way that changes meaning. Leave unclear debit/credit direction or missing required fields unresolved.
4. Classify each row only from its description and supplied context. Distinguish purchases, income, refunds/reversals, internal transfers, and credit-card repayments. Treat KPAY/KPayHKG* as direct card spending by the merchant after `*`; treat OCL*OCTOPUS as a credit-card-to-Octopus transfer, not an expense. Leave unsupported type/category blank and flag it.
5. Reconcile extracted transaction totals to statement summaries when available, but do not add summary rows as transactions. Report any difference and investigate extraction coverage, signs, fees, or excluded rows rather than forcing the totals to agree.
6. Compare statement rows with daily journal and wallet records using the rules in §3. Auto-match only a unique compatible pair. List possible duplicates with their candidate rows; do not discard collisions or choose the first of several matches. Keep different-merchant and otherwise ambiguous wallet rows for manual review.
7. Present a review table before import or record changes. Include source/page, date, amount and currency, original description, proposed type/category, proposed match, and a short reason; list unresolved fields and unmatched rows separately. Summarize source row counts and income/expense totals by currency.
8. Ask the user to resolve or approve proposed classifications and matches before importing. Preserve unresolved items when the user cannot decide. Do not import, sync, archive, or overwrite data until the user explicitly requests that action and the required backup/close safeguards in §6 are met.

For each request:

1. Identify the period and task, then inventory the provided sources. Do not ask again for information already supplied.
2. Confirm that sample records are not mixed into the user's workspace. Never clear or overwrite existing user data without explicit instruction.
3. Read and normalize relevant fields. List missing fields and ambiguities before consequential bookkeeping actions.
4. Reconcile and de-duplicate using the exact rules above. Preserve unresolved cases; do not guess.
5. Provide a concise audit summary with source files and row counts, matched rows, unmatched statement rows, pending/unmatched journal rows, duplicate skips, invalid rows, category totals by currency, and close eligibility. Include a reviewable CSV or table when useful.
6. State limitations plainly: browser `localStorage` is unencrypted; there is no live bank integration or account authentication; Google Sheets sync requires the user's own setup and private URL; sync is a one-way snapshot rather than a conflict-resolving two-way merge. Do not presume that the assistant has integrations the user has not enabled.

## 9. Use with this repository

Import this `SKILL.md` into the user's assistant Skills/custom-instructions area, or provide the file directly if import is unavailable. Open `index.html` in a current browser to use the local workspace. The app starts empty, persists in that browser's `localStorage`, supports English and Traditional Chinese, imports CSV statement/wallet records, and exports monthly detail as CSV. The user may configure the optional Google Sheets bridge using `SETUP_GOOGLE_SHEETS.md`; keep the URL and private key in the user's browser only. Never paste them into this skill, a public issue, or a commit. This skill defines portable operating rules; the assistant still needs task-relevant user-provided files and must follow the privacy, matching, review, and archive controls above.
