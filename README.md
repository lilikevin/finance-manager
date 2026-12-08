# Ledgerly — Personal Finance Manager

A clean, reusable, privacy-first personal finance web app. It ships with **empty data** and stores records in the browser's local storage. It is a starter module, not a financial institution, tax adviser, or encrypted records vault.

## Features

- Single-page workspace with Overview, Accounts, Daily Journal, Income / Expense, and a secondary More menu for Insurance, Tax, Valuation, Statements, and Recurring Expenses.
- Account labels and totals for deposits, credit cards, mortgages, insurance, investments, retirement accounts, and wallets.
- Date, currency, amount, category, and channel-based daily bookkeeping. Reconciliation supports pending, matched, and unmatched states; statement matching is based on date + amount + channel, with matched statements linked instead of counted a second time.
- E-wallet import de-duplicates entries across accounts by date + amount.
- Recurring expenses can be generated on demand. Deviations within 10% of the expected amount auto-record; deviations above 10% require confirmation.
- Monthly detail CSV archive with an in-app summary. Archiving is blocked while that month's journal entries are not reconciled.
- Statement checklist with due dates, credit-card points balances with expiry warnings, and manual/bank-linked asset valuation records without address fields.

## Run locally

Open `index.html` in a current browser. No build step, server, account, or network API is required. The interface uses local storage in the current browser. Use **Remove data** controls (record removal) or clear this site's browser storage to erase all local records. Do not use a shared/public device for sensitive data.

For CSV imports, provide a header row. Wallet and statement CSV files should include `date` (or `transaction_date`), `amount`, and `channel`; optional columns include `currency`, `kind`, `category`, and `description`. Use the channel labels `Cash`, `E-payment`, `Credit card`, or `Bank account`. Statement rows are matched to journal rows on date + amount + channel. Unmatched statement lines remain separate and are not added as journal expenses. Exported monthly detail is CSV, which can be opened in a spreadsheet application.

## Privacy and limitations

This repository contains no personal finance records or seeded values. The application asks for non-identifying labels and totals; never add names, addresses, account/card identifiers, credentials, or other sensitive identifiers. Data is unencrypted browser-local storage and can be read by anyone with access to the browser profile. CSV import is intentionally simple and does not fully handle quoted commas or bank-specific formats. Validate reconciliations before relying on exports. Currency totals are not converted across currencies.

---

# 繁體中文

Ledgerly 是乾淨、可重用、以隱私為先的個人財務管理網頁模組。專案**不含任何預填財務資料**，記錄只保存在目前瀏覽器的 local storage。這是起始模組，不是金融機構、稅務顧問或加密的文件保管庫。

## 功能

- 單頁介面：Overview、Accounts、Daily Journal、Income / Expense；More 次要選單包含 Insurance、Tax、Valuation、Statements、Recurring Expenses。
- 支援存款、信用卡、按揭、保險、投資、退休帳戶及電子錢包的帳戶標籤與總額。
- 每日記帳可記日期、幣別、金額、分類及渠道。對帳狀態為 pending、matched、unmatched；按「日期＋金額＋渠道」配對，配對後關聯帳單明細，不重複計入。
- 跨帳戶電子錢包匯入以「日期＋金額」去重。
- 可按需產生週期支出：與預期金額差異在 10% 以內自動記錄；超過 10% 必須確認。
- 每月可匯出明細 CSV，應用程式內保留摘要；當月仍有未完成對帳的日記時會阻止封存。
- 帳單清單及到期日；資產估值支援手動／銀行來源紀錄，沒有地址欄位。

## 開始使用

以現代瀏覽器直接開啟 `index.html`，不需要建置、伺服器、帳號或 API。資料存在目前瀏覽器的 local storage。若要清除全部資料，清除該網站的瀏覽器儲存空間；請勿在共用或公開裝置輸入敏感資料。

匯入 CSV 時需有標題列。電子錢包及帳單 CSV 應包含 `date`（或 `transaction_date`）、`amount`、`channel`；可選欄位為 `currency`、`kind`、`category`、`description`。渠道名稱使用 `Cash`、`E-payment`、`Credit card` 或 `Bank account`。帳單依日期＋金額＋渠道與日記配對；未配對帳單列會獨立保留，不會直接算成支出。每月明細匯出為 CSV，可用試算表軟體開啟。

## 讓自己的 AI 助理使用此模組

將本 repository 的 `SKILL.md` 匯入或提供給 AI 助理作為技能／專案指引，並讓助理在操作前閱讀它。可提供去識別化的銀行／信用卡月結單、電子錢包紀錄及每日記帳資料。助理至少需要每筆紀錄的**日期、幣別、金額、渠道**（cash／e-payment／credit card／bank account）；帳單亦需相同的日期、金額、渠道以進行配對。若要分類，再提供收入／支出類別。請勿提供姓名、地址、完整帳號、卡號、登入憑證或不必要的識別資訊；先移除資料中的識別欄位。匯入前請檢查資料；跨貨幣金額不會自動換算。

## 隱私與限制

Repository 不含個人財務資料或示範金額。應用程式使用未加密的瀏覽器本機儲存，能存取該瀏覽器設定檔的人也可能讀取資料。CSV 解析採簡化格式，不完整支援含逗號的引號欄位或各銀行專屬格式。請自行核對對帳與匯出結果；不同幣別不會互相換算。
