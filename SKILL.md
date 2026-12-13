---
name: personal-finance-manager
description: Reproduce a privacy-preserving personal finance workflow from user-provided statements, wallet records, and daily journal data; reconcile, categorize, de-duplicate, and prepare a controlled monthly close without inventing missing facts.
---

# Personal Finance Manager — Portable Operating Skill

Use this skill to carry out the user's requested personal-finance workflow with the Ledgerly browser app when available, or with a transparent table/CSV workflow otherwise. This is a bookkeeping workflow, not financial advice, a bank connection, or an independent source of financial truth. Start with an empty workspace; never seed sample amounts or transactions.

**Regional scope:** The author designed Ledgerly and this workflow around the Hong Kong context, including local financial products, terminology, and common practices. For use elsewhere, localize and verify the relevant products, currencies, payment channels, dates, tax rules, terminology, and legal or regulatory requirements before relying on the workflow. Treat the repository's Hong Kong credit-card references as inapplicable unless they have been reviewed and replaced for the user's region.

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

## 3A. Confirmed balances, estimates, and statement reconciliation

Use this workflow whenever the user asks for a current balance estimate or provides a statement with a closing balance.

1. For each account, keep a last-confirmed amount, its currency, and its confirmation date. Record whether the anchor came from a statement or a user-confirmed amount. Do not infer an account, currency, date, or opening balance.
2. Estimate only from journal entries and the two legs of a recorded transfer dated strictly after the confirmed date and on or before the estimate date. State the estimate date. Exclude statement lines: they are evidence for matching, not a second movement.
3. For asset accounts such as deposits and wallets, expenses reduce the balance and income increases it. For credit cards and mortgages, positive amounts mean debt owed: expenses increase debt, while refunds/income and repayments reduce debt. Apply each transfer leg once to its own account. Never turn an internal transfer or repayment into income or expense.
4. Count only entries explicitly linked to the account. Entries without an account link stay outside every account estimate. If a linked entry has an invalid date or amount, or a currency that differs from the account, do not silently apply it; report the count of linked rows left unapplied. Do not convert currencies without an explicit valid rate and rate date.
5. Present the last-confirmed balance and date separately from the estimated balance and its date. Label the latter as an estimate. Do not describe an estimate as a bank balance or confirmed fact.
6. Before re-entering a transaction from a statement, screenshot, receipt, or chat record, search for an existing entry by date, amount, currency, channel, and account/wallet identity. Reuse and match the existing entry when it is the same transaction. Do not add a second journal row. If identity or merchant conflicts, leave the candidate for the user's decision.
7. When a statement provides a closing balance, first check that the amount is numeric, the closing date is valid, the account is identified, and any stated currency matches the account. If the file has conflicting balances, dates, accounts, or currencies, do not apply the closing balance; ask the user to resolve it.
8. Compare the estimate through the statement closing date with the statement's closing figure. Show both numbers and the signed difference. The statement is authoritative for the confirmed balance, but do not silently invent or alter transaction rows to force the estimate to agree.
9. Surface a difference for review. Suggest checking omitted transactions, fees, interest, refunds, duplicate entries, and posting dates. Ask the user to decide whether to add a missing item or record another explanation. Preserve the original difference and review reason.
10. In Ledgerly, a validated imported closing balance with an identified account and date becomes the new confirmed anchor, and the difference is saved for review. Never replace the anchor when the closing amount, date, account, or currency is ambiguous, or when the statement is older than the latest confirmed balance. An AI assistant processing files outside the app must show the comparison and get the user's approval before changing records.

## 4. Categories, recurring expenses, and due dates

- Categorize only from supplied descriptions, context, or an explicit user mapping. Leave uncertain items uncategorized or flagged rather than inventing a category.
- For card-reward analysis, classify on two independent axes: one primary **spending scenario** and one **payment route**. Do not infer one axis from the other. Preserve the original statement description, merchant, and source; if a route or scenario is unclear, mark it unknown for review rather than guessing.
- Use these ten spending scenarios, based on the issuer's reward logic:
  1. **Local dining:** primarily dine-in. Food-delivery apps normally belong under everyday online shopping unless the issuer's terms classify them differently.
  2. **Designated merchants:** issuer-specific named merchants or named promotional channels, such as HSBC Red's designated merchants or an HKTVmall Monday offer. Keep the campaign/eligibility match as an offer tag as well; this label must not erase the real merchant or the purchase context.
  3. **Everyday retail / supermarkets:** physical supermarkets, department stores, drugstores, and electronics shops.
  4. **Everyday online shopping:** general online stores, food-delivery apps, and online ticket purchases.
  5. **Overseas in-person, foreign-currency spend:** purchases made in person abroad and charged in a foreign currency.
  6. **Foreign-currency online / cross-border HKD:** online services or travel purchases such as App Store, Netflix, flights, or hotels, including cross-border transactions billed in HKD. Check issuer rules and possible cross-border fees; currency alone does not prove eligibility.
  7. **Transport / Octopus:** retain a subtype distinguishing ordinary rides/fares, automatic top-up, and manual top-up.
  8. **E-wallet / QR payments:** PayMe, AlipayHK, and WeChat Pay transactions.
  9. **Tax / government payments:** taxes and other government payments.
  10. **Recurring bills / premiums:** autopay, telephone bills, and insurance premiums.
- Independently tag one of these five payment routes where supported: **physical card**; **mobile Pay** (Apple Pay / Google Pay); **UnionPay app**; **third-party wallet** (AlipayHK / WeChat Pay / PayMe); or **card number entered directly online**. Record the actual route, not merely the card product or merchant. If a statement does not identify the route, leave it unknown for review.
- A transaction may meet both a general scenario and a named-offer rule. Select one primary scenario for scenario totals, and retain any additional campaign eligibility as a separate offer tag. Count the purchase amount only once; calculate card rewards using the issuer's verified channel, merchant, registration, and cap rules.
- The app's current broad journal `channel` values (`Cash`, `E-payment`, `Credit card`, `Bank account`) are not the five detailed payment-route tags. Do not put the scenario or detailed route into that field or invent unsupported app values. Keep them as separate analysis metadata until the app has dedicated fields.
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
8. If a source contains a closing balance, apply §3A. Keep the balance separate from transaction rows, compare it with the account estimate through the statement date, and show the difference before replacing the confirmed anchor.
9. Ask the user to resolve or approve proposed classifications and matches before importing. Preserve unresolved items when the user cannot decide. Do not import, sync, archive, or overwrite data until the user explicitly requests that action and the required backup/close safeguards in §6 are met.

For each request:

1. Identify the period and task, then inventory the provided sources. Do not ask again for information already supplied.
2. Confirm that sample records are not mixed into the user's workspace. Never clear or overwrite existing user data without explicit instruction.
3. Read and normalize relevant fields. List missing fields and ambiguities before consequential bookkeeping actions.
4. Reconcile and de-duplicate using the exact rules above. Preserve unresolved cases; do not guess.
5. Provide a concise audit summary with source files and row counts, matched rows, unmatched statement rows, pending/unmatched journal rows, duplicate skips, invalid rows, category totals by currency, and close eligibility. Include a reviewable CSV or table when useful.
6. State limitations plainly: browser `localStorage` is unencrypted; there is no live bank integration or account authentication; Google Sheets sync requires the user's own setup and private URL; sync is a one-way snapshot rather than a conflict-resolving two-way merge. Do not presume that the assistant has integrations the user has not enabled.

## 9. Use with this repository

Import this `SKILL.md` into the user's assistant Skills/custom-instructions area, or provide the file directly if import is unavailable. Open `index.html` in a current browser to use the local workspace. The app starts empty, persists in that browser's `localStorage`, supports English and Traditional Chinese, imports CSV statement/wallet records, and exports monthly detail as CSV. The user may configure the optional Google Sheets bridge using `SETUP_GOOGLE_SHEETS.md`; keep the URL and private key in the user's browser only. Never paste them into this skill, a public issue, or a commit. This skill defines portable operating rules; the assistant still needs task-relevant user-provided files and must follow the privacy, matching, review, and archive controls above. Apply the regional-scope notice at the beginning of this skill before using local card, tax, product, or regulatory guidance.


## 10. Hong Kong credit-card guide and quota estimates

### Find and verify public card terms

Use this workflow when adding or refreshing a card profile. The skill describes how to research terms; individual products and reward figures belong only in the app's editable reference catalogue.

1. Fix the reference date and identify the exact issuer, card variant, payment network, and market. Do not combine terms from different variants.
2. Search the issuer's official Hong Kong product page first, then open its linked reward terms, promotion terms, Key Facts Statement, and fee schedule. Use public issuer sources; search snippets are discovery aids, not evidence.
3. For each claim, record the source URL and the date checked. Separate ordinary earning from registered promotions, welcome offers, annual-fee conditions, and temporary merchant offers.
4. Verify the exact product name, network, and tier. Check whether the product has been renamed or discontinued. If the supplied name cannot be matched to an issuer product, leave it unverified instead of guessing.
5. Read the product page for ordinary earning, the promotion terms for temporary benefits, and the Key Facts Statement or fee schedule for annual fees and transaction charges. Record the dates and URLs for each material claim.
6. Capture eligible spend, cap and reset period, start/end dates, registration timing, spend thresholds, above-cap rate, excluded transaction types, merchant-code rules, and foreign-currency basis when the issuer states them. Distinguish per-card from combined issuer-wide thresholds.
7. Compare a live product-page headline with the detailed terms. If rates, dates, caps, eligibility, or stacking rules conflict or are missing, preserve the conflict and mark the claim unverified. Do not carry an expired offer forward or borrow a different card variant's terms.
8. For miles or points, state the valuation assumption and the issuer's conversion ratio. Calculate gross reward value on that basis, then subtract only the verified FX, cross-border, or other applicable transaction fees when comparing overseas spend. Do not assume a fee or exemption applies to every card or transaction.
9. Check DCC and cross-border fees separately. Explain that choosing the merchant's local currency can avoid accepting DCC; do not assign a universal DCC markup or infer card eligibility from currency alone. Check issuer rules for overseas-registered HKD charges and any regional surcharge.
10. When relevant, compare local dining, direct online shopping, foreign-currency spending, overseas merchants charging HKD, Octopus top-ups, local and cross-border e-wallets, tax, fuel, and recurring bills. Check payment route, merchant code, registration, cap, and exclusions for each.
11. Mark offers as expired after their stated end date. Mark renewal pending when no new official terms have been announced. Use “Not stated” for a material term the issuer sources do not specify.
12. Keep user-supplied figures visibly distinct from issuer-verified facts. Do not copy a user's card holdings, account links, transaction data, or personal allocation into the public catalogue or this skill.

- Treat the repository's Hong Kong card guide as editable public product-reference material, not a personalized recommendation or issuer decision. Reference data has an explicit as-of date; prefer current official issuer terms over old promotional headlines.
- Keep the user's card holdings, account links, and HSBC Visa Signature category unset until the user enters them. Never include the user's holdings, allocation choices, transaction rows, balances, or account identifiers in public reference data.
- Distinguish official issuer-verified terms from user-supplied, unverified, expired, or not-yet-announced offers. Do not carry an expired multiplier or cap into a later period without new issuer terms. Keep the source URL beside each issuer-verified profile.
- Offer-quota totals are estimates from journal expenses linked to the selected credit-card account. Apply the offer period, category, merchant and cap only when the available fields support them. HSBC Red designated-merchant matching uses the journal Merchant field without regard to letter case. Do not claim issuer eligibility from a merchant name alone where issuer coding or registration also applies.
- Show period caps, used and remaining estimates, historical periods, and 80%/exhausted states. Missing account links or unavailable FX conversion must be explicit; do not silently count unlinked or unconverted spending.
- For reward comparison, the guide's HK$0.10-per-mile figure is an assumption, not a cash value. State that issuer statements and offer records prevail.
- For overseas card purchases, recommend paying in the merchant's local currency to avoid Dynamic Currency Conversion (DCC). Explain that card-based/cross-border fees differ by issuer and transaction; prompt users to check their current fee schedules rather than generalize an unverified exemption.
- The guide's quick calculator must split spending at known caps and separately calculate above-cap rates only when published. If rate, period, cap, or eligibility is unverified, label the result and do not invent a precise reward.
