---
name: personal-finance-manager
description: Maintain an empty-by-default personal finance workspace; safely organize user-provided statements, wallet records, and daily records without inventing values or leaking private data.
---

# Personal Finance Manager Skill

## Purpose and privacy
Use this skill with the Ledgerly web app in this repository. It is a structure-and-features module, not a source of financial truth. Never fabricate or infer transaction values, balances, account details, policy details, addresses, or tax values. Start with empty data. Treat all user records as sensitive and do not commit or publish them. Do not place names, addresses, account numbers, card digits, credentials, property addresses, policy identifiers, or tax identifiers in app labels, files, logs, or repository content. Prefer non-identifying labels. The app stores data in unencrypted browser-local storage.

## Inputs the assistant needs
Ask the user to supply files/data explicitly; do not request credentials. For reconciliation, use bank/card statements plus daily journal records and e-wallet records. Minimum matching fields are date, amount, currency, and channel. The app's statement match key is date + amount + channel; currency is retained but is not part of the key. Wallet duplicate detection is date + amount across accounts. Keep currencies explicit; never add unlike currencies together. Optional useful fields include transaction description, income/expense kind, category, statement period, and due date. Before import, minimize data and remove direct identifiers not needed for bookkeeping.

## Operating procedure
1. Confirm the workspace is empty before beginning; do not seed sample values. If local browser storage contains old records, obtain the user's direction before modifying or clearing those records.
2. Read source statements, wallet exports, or user-provided daily records. Extract only relevant rows and preserve source provenance. Never upload statement data to this public repository.
3. Normalize date, amount, currency, channel and optional category. Map channels only to Cash, E-payment, Credit card, or Bank account when supported by evidence; otherwise flag for user review.
4. Add a daily journal item once. Import statement rows separately and match by date + amount + channel. A match links the statement row and journal row; it must not create a second expense. Unmatched rows remain visibly unresolved for review.
5. Before wallet import, deduplicate by date + amount across accounts. If two genuinely distinct entries share those values, stop and have the user resolve the ambiguity instead of silently discarding a record.
6. For recurring expenses, compute absolute percentage deviation from expected. At or below 10%, auto-record the due item. Above 10%, do not record until the user confirms; retain it as awaiting confirmation. Never treat a tolerance rule as evidence that a charge is legitimate.
7. Categorize income and expense using evidence; leave uncertain categories unresolved. Do not combine or convert amounts across currencies without an explicit rate and date supplied by the user.
8. Monthly archive may proceed only if all journal items for the month are reconciled. Keep only a summary in the app and put detail in a user-controlled spreadsheet/CSV. Do not commit either archive to Git.
9. Review due dates for statements and configured recurring items. For valuation, allow manual or bank-link source metadata only; never collect a property address. Never store bank login credentials.
10. Before sharing, exporting, or committing any artifact, scan for direct identifiers and financial records. Public repository content must contain app structure only and empty data.

## CSV field guidance
Wallet and statement CSVs should provide a header and rows with `date` (or `transaction_date`), `amount`, and `channel`; optional columns are `currency`, `kind`, `category`, `description`. The current browser app has a simple CSV parser; preprocess quoted-comma fields carefully. Keep statement lines separate from journal entries. Review import counts and unresolved rows after every import.

## User-facing reporting
Report reconciliation counts, unresolved items, duplicate skips, and archive status without exposing unnecessary sensitive details. If a task cannot be completed because required fields are absent or ambiguous, state precisely which fields are missing and leave records unresolved rather than guessing.
