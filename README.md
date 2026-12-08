# Ledgerly — Personal Finance Manager

Ledgerly is a reusable, bilingual (English / 繁體中文) personal-finance management module implementing the workflows specified for this project. It starts with **empty data**. It is intended both as a browser-based workspace and as a reproducible idea/workflow that another person can use with their own AI assistant by importing [`SKILL.md`](SKILL.md).

The project contains no personal financial records. Every user must supply their own records to their own browser or assistant. Do not commit anyone's statements, transaction exports, balances, or generated archives to this repository.

## Features

- **Overview:** status snapshot based on the user's own browser data; no demo balances or transactions.
- **Accounts:** tracks account labels, type, currency, and total for deposits, credit cards, mortgages, insurance, investments, retirement accounts, and wallets. It does not request account/card identifiers.
- **Daily Journal:** records date, currency, amount, channel (cash, e-payment, credit card, bank account), category/type, description, and reconciliation status (pending, matched, unmatched). Statement matching uses **date + amount + channel** and links a statement row to a journal item rather than recording it twice. Unmatched statement lines remain visible and block monthly close.
- **Income / Expense:** category breakdowns are grouped by currency; unlike currencies are never added together.
- **Wallet de-duplication:** wallet CSV import skips repeated **date + amount** entries across accounts.
- **Recurring Expenses:** on-demand due-entry generation; deviations within 10% of expected amount auto-record; deviations above 10% require explicit confirmation before recording.
- **Insurance:** policy-type directory, non-identifying provider label, renewal dates and reminders, annual premium and payment frequency, status, and totals grouped by currency. No policy numbers, personal addresses, or credentials are collected.
- **Tax:** tax-year/type/due-date/status checklist; no taxpayer identifier field.
- **Valuation:** chronological, address-free asset history; manual or bank-provided valuation source, per-currency latest totals, and historical records. “Bank-provided” records a value obtained elsewhere; it is not a live bank API connection.
- **Statements:** account statement checklist with statement period and due date.
- **Credit-card points:** optional points balances with expiry status and warnings.
- **Monthly close:** blocked if journal entries or imported statement lines for the month remain unreconciled. A summary remains in the app; detailed rows download as a spreadsheet-compatible CSV.
- **Language switch:** toggle English / Traditional Chinese in the header; the choice is stored in this browser.

## Run the app

Open `index.html` in a current browser. No build step, account, server, or service credentials are required. All records stay in that browser's local storage. This local store is **not encrypted**; use a device/browser profile you control and clear its site data when appropriate.

To import a statement or wallet export, choose the corresponding CSV import action in Daily Journal. CSV files need a header row and at minimum `date` (or `transaction_date`), `amount`, and `channel`; optional columns include `currency`, `kind`, `category`, and `description`. Quoted fields and commas are supported. Accepted channel labels are `Cash`, `E-payment`, `Credit card`, and `Bank account`. Statement imports match against journal rows using the project match rule; wallet imports de-duplicate by date + amount. Check unresolved rows after import.

### Monthly close

Choose the month to close in Income / Expense. The app refuses to archive while any journal item is not matched or any statement line remains unmatched. On success, it saves category/type/currency summaries in the app and downloads the detailed rows as CSV. The downloaded file can be opened in Excel, Numbers, or imported into Google Sheets. This repository does **not** include automatic Google Sheets authorization, direct spreadsheet writing, or cloud sync; if a user's AI assistant has Google Sheets tools and the user authorizes them, that assistant may put the exported detail into a spreadsheet separately.

## Use the AI skill to reproduce the workflow

1. Download or copy [`SKILL.md`](SKILL.md) and import it into the Skills / custom-instructions area of your AI assistant. If that assistant supports repository-based skill imports, point it at this repository; otherwise upload the Markdown file.
2. Start a finance-management task and tell the assistant which period and workflow you want (for example, reconcile a month, de-duplicate e-wallet records, categorize expenses, or prepare a monthly close).
3. Supply only your own relevant statement files, wallet records, and daily bookkeeping records. The minimum fields for reconciliation are **date, currency, amount, and channel**. The match key is date + amount + channel. Include category/type when you want category summaries. No passwords, bank logins, or API secrets are needed.
4. Ask the assistant to report matched, unmatched, duplicate-skipped, and unresolved counts before any monthly close. Provide explicit confirmation for any recurring item that differs by more than 10% from its expected amount.
5. Review the assistant's output before importing it into your local workspace or spreadsheet. Use the web app for local browser entry, or ask the assistant to return a sanitized table/CSV if you are working without the app.
6. Keep all private records outside this public repository. Never commit statements, private CSV/XLSX files, insurance/tax documents, valuation exports, balances, or personal details.

The skill is a portable workflow guide; what an assistant can directly read or write depends on that assistant's own file, spreadsheet, and browser integrations. It must not invent missing values or silently resolve ambiguous matches.

## Scope and integrations

This implements the requested finance workflows in a standalone browser module and a portable AI skill. It is not a connection to a bank, insurer, tax authority, or existing private finance workspace. There is no live bank linking, Google Sheets OAuth/write integration, cross-device sync, authentication, or encrypted storage in this repository. A bank-provided valuation can be recorded as source metadata without connecting an account. Spreadsheet detail is downloaded locally as CSV.

## 繁體中文

Ledgerly 是可重用的英／繁中個人財務管理模組，實作本專案指定的工作流程。初始資料**完全空白**。專案同時包含瀏覽器應用程式與可攜式 [`SKILL.md`](SKILL.md)，其他使用者可把 skill 匯入自己的 AI 助理，依相同規則重建流程。

Repository 不含任何個人財務紀錄。使用者必須自行提供自己的資料給自己的瀏覽器或 AI 助理。切勿把月結單、交易匯出檔、餘額或封存檔提交到此 repository。

### 功能

- **總覽：**依目前瀏覽器資料顯示狀態；沒有示範餘額或交易。
- **帳戶：**以帳戶標籤、類型、幣別及總額追蹤存款、信用卡、按揭、保險、投資、退休帳戶及電子錢包；不要求帳號或卡號。
- **每日記帳：**記錄日期、幣別、金額、渠道（現金、電子支付、信用卡、銀行帳戶）、分類／收支類型、說明及對帳狀態（pending、matched、unmatched）。月結單依**日期＋金額＋渠道**配對，配對只關聯到日記項目，不會重複記帳。未配對明細會顯示，並阻止月結封存。
- **收入／支出：**按分類檢視，彙總時依幣別分組，不會跨幣別相加。
- **電子錢包去重：**匯入時跨帳戶依**日期＋金額**跳過重複項目。
- **週期支出：**按需產生到期項目；與預期金額差異在 10% 以內會自動記錄，超過 10% 必須明確確認後才記錄。
- **保險：**保險類型清單、不含識別資訊的服務商標籤、續保日期與提醒、年度保費及繳費頻率、狀態，以及依幣別分組的保費總額；不收集保單號碼、個人地址或登入資料。
- **稅務：**稅務年度／類型／到期日／狀態清單；不設納稅人識別碼欄位。
- **估值：**不含地址的資產估值時間線；支援手動或銀行提供的估值來源、依幣別計算的最新總額及歷史紀錄。「銀行提供」是記錄從其他地方取得的數值，不是即時銀行 API 連線。
- **月結單：**按帳戶追蹤月結期間及到期日。
- **信用卡積分：**可選的積分餘額與到期狀態提醒。
- **每月封存：**當月尚有未配對日記項目或月結單明細時會阻止封存；完成後在應用程式內保留摘要，並下載試算表可開啟的 CSV 明細。
- **語言切換：**可在頁首切換 English／繁體中文，並記住此瀏覽器的選擇。

### 開始使用

以現代瀏覽器直接開啟 `index.html`，不需建置、帳號、伺服器或服務憑證。所有資料留在目前瀏覽器的 local storage，**不會加密**；請在自己控制的裝置／瀏覽器設定檔使用，必要時清除網站資料。

在每日記帳頁匯入月結單或電子錢包 CSV。檔案需有標題列，至少包含 `date`（或 `transaction_date`）、`amount`、`channel`；可選欄位包括 `currency`、`kind`、`category`、`description`。支援引號欄位及欄位內逗號。渠道標籤使用 `Cash`、`E-payment`、`Credit card`、`Bank account`。月結單依日期＋金額＋渠道配對；電子錢包依日期＋金額去重。匯入後檢查所有未解決項目。

### 匯入 AI skill 以重建你的工作流程

1. 下載或複製 [`SKILL.md`](SKILL.md)，匯入 AI 助理的 Skills／自訂指示區。若助理支援 repository skill 匯入，可直接指定本 repository；否則上傳 Markdown 檔。
2. 開始一個財務管理任務，告訴助理期間及目標，例如月結對帳、電子錢包去重、支出分類或準備月結封存。
3. 只提供自己相關的月結單、電子錢包紀錄及日常記帳紀錄。對帳最低需求是**日期、幣別、金額、渠道**；配對鍵為日期＋金額＋渠道。要做分類摘要，請附上收入／支出類別。無須提供密碼、銀行登入資料或 API secret。
4. 月結前要求助理列出已配對、未配對、跳過重複及待處理筆數。週期項目若與預期金額差異超過 10%，必須明確確認。
5. 檢查助理的輸出後，再匯入本機工作區或試算表。若不使用此網頁應用程式，可請助理回傳整理後的表格／CSV。
6. 所有私人資料都留在公開 repository 之外。不要提交月結單、私人 CSV／XLSX、保險或稅務文件、估值匯出檔、餘額或個人資訊。

Skill 是可攜式工作流程指引；AI 助理能否直接讀寫檔案、試算表或瀏覽器，取決於該助理自身的整合工具。不得臆造缺漏資料，也不得默默處理有歧義的配對。

### 整合範圍

本 repository 實作指定財務流程及可攜式 AI skill；它不會連接銀行、保險公司或稅務機關。目前沒有即時銀行連結、Google Sheets OAuth／寫入整合、跨裝置同步、登入驗證或加密儲存。銀行提供的估值可作為來源資訊記錄，但不會連接帳戶。試算表明細由本機下載為 CSV。
