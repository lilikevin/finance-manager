# Ledgerly — Personal Finance Manager

Ledgerly is a reusable bilingual (English / Traditional Chinese) personal-finance workspace with **empty starting data**. It runs in a browser, keeps a local copy, and can copy a snapshot to a Google Sheet owned by the user. It also includes a portable AI workflow in [`SKILL.md`](SKILL.md).

This public repository contains only app structure and instructions. It contains no personal financial records. Never commit statements, account balances, transaction exports, private setup URLs, access keys, or generated archives here.

## Features

- **Overview and accounts:** Track account labels, types, currencies, and totals for deposits, credit cards, mortgages, insurance, investments, retirement accounts, and wallets. No account/card numbers are requested.
- **Daily Journal:** One-tap Quick entry opens a shorter form with today’s date and recent preferences filled in; optional category/description fields stay collapsed. Statement matching uses **date + amount + channel + currency** to avoid cross-currency errors and never creates a second transaction. “Match all” pairs each statement line at most once; unmatched lines remain separate.
- **Income / Expense:** Review category totals grouped by currency; unlike currencies are never added together.
- **Wallet de-duplication:** CSV imports skip repeated **date + amount** entries across accounts.
- **Recurring Expenses:** Generate due entries on demand. A difference within 10% of the expected amount is auto-recorded. A difference above 10% requires explicit confirmation. The next due date advances after generation, and early generation is blocked.
- **Insurance and Valuation:** Maintain renewal and premium reminders, and address-free asset value histories. “Bank-provided” means a value the user recorded from elsewhere; there is no live bank connection.
- **Tax, Statements, and Points:** Track tax periods, statement dates, and credit-card point expiries.
- **Monthly close:** Block an archive while the month has unreconciled journal or statement rows. Keep summary totals in the app and export details to CSV.
- **Google Sheets copy:** In Settings / Sync, send all app records to matching tabs in the user's own Sheet. The app stays usable offline; a failed sync never clears localStorage.
- **Accessibility and usability:** A persistent large-text toggle, higher-contrast text, larger touch targets, keyboard-visible focus, a skip link, and a wrapped mobile navigation without horizontal scrolling. The Overview shows current-month income and expense totals separately by currency.
- **Language switch:** English / 繁體中文, including Settings / Sync.

### 易用性功能（繁體中文）

- **快速記帳：** 一按即可開啟精簡表單，自動填入今天日期及最近使用的偏好；分類和說明可在選填資料中展開。
- **本月摘要：** 總覽會分別顯示本月收入與支出，並按幣別分組，不會混合不同幣別。
- **批次對帳：** 「全部配對」會以日期、金額、渠道及相同幣別配對，每筆月結單明細只會使用一次。
- **無障礙與長者易用性：** 可記住的大字模式、較高文字對比、較大的觸控按鈕、清晰鍵盤焦點、跳至主要內容連結，以及不需橫向捲動的手機版導覽。

## Run the app and privacy

Open `index.html` in a current browser. No build step is needed. Records are kept in that browser's localStorage, which is **not encrypted**. Use a device and browser profile you control. The Google Sheet connection is optional and belongs to the user; this repository does not receive the user's data.

The app is the source for each sync. A sync replaces rows in the app-managed Sheet tabs with a full snapshot of this browser's records. Changes made directly in those Sheet tabs are not imported into the app. Keep important Sheet-only edits in a separate tab before syncing. “Disconnect” only removes the URL saved in this browser; it does not delete app data or Sheet data.

## Google Sheets setup / Google 試算表設定

The full standalone guide is [`SETUP_GOOGLE_SHEETS.md`](SETUP_GOOGLE_SHEETS.md). The steps below are also provided in both languages so a user can follow them from this README alone.

### 繁體中文：第一次設定

1. 在瀏覽器開啟 [Google 試算表](https://sheets.google.com)。
2. 登入你自己的 Google 帳戶。
3. 按「空白」建立新試算表。
4. 在新試算表上方按「擴充功能」。
5. 在選單按「Apps Script」。
6. 在 Apps Script 編輯器左邊按「Code.gs」。
7. 在編輯區按一下，再按 Ctrl+A（Mac 按 Command+A）全選原有內容。
8. 開啟本 repository 的 [`Code.gs`](Code.gs) 檔案。
9. 複製整份 `Code.gs` 程式碼。
10. 回到 Apps Script 編輯器，把程式碼貼到 `Code.gs` 編輯區。
11. 把程式碼最上方的 `REPLACE_WITH_YOUR_OWN_RANDOM_KEY_AT_LEAST_32_CHARACTERS` 改成你自己建立的至少 32 個英文字母和數字。
12. 把私人金鑰記在只有你能看的地方。
13. 在 Apps Script 上方按「儲存專案」圖示。
14. 在上方函式選單選 `setupFinanceManager`。
15. 按「執行」。
16. 在 Google 權限畫面選擇擁有這份試算表的帳戶。
17. 在權限畫面按「允許」，讓程式建立及更新你自己的試算表分頁。
18. 回到試算表視窗。
19. 確認已出現 `accounts`、`journal`、`statements`、`statementLines`、`recurring`、`policies`、`tax`、`valuations`、`points` 和 `archives` 分頁。
20. 回到 Apps Script 編輯器右上角按「部署」。
21. 在選單按「新增部署作業」。
22. 在「選取類型」旁按齒輪圖示。
23. 在類型清單選「網頁應用程式」。
24. 在「以誰的身分執行」選「我」。
25. 在「誰可以存取」選「任何人」。
26. 按「部署」。
27. 如出現授權畫面，按「授權存取」。
28. 在 Google 帳戶清單選擇你的帳戶。
29. 在權限畫面按「允許」。
30. 在部署完成畫面按「複製」複製網頁應用程式網址。
31. 在網址最後輸入 `?fmkey=`。
32. 在 `?fmkey=` 後貼上你的私人金鑰。
33. 開啟 Ledgerly app。
34. 按右上角齒輪進入「設定／同步」。
35. 把完整網址貼到「Apps Script 網頁應用程式網址」欄。
36. 按「立即同步」。
37. 等待狀態列顯示「同步完成」。
38. 確認狀態列顯示最後同步時間和同步筆數。

### English: first-time setup

1. Open [Google Sheets](https://sheets.google.com) in your browser.
2. Sign in to your own Google account.
3. Click “Blank” to create a new spreadsheet.
4. In the new spreadsheet, click “Extensions” in the top menu.
5. Click “Apps Script” in the menu.
6. In the Apps Script editor, click “Code.gs” on the left.
7. Click inside the editor and press Ctrl+A (Command+A on Mac) to select the existing text.
8. Open this repository's [`Code.gs`](Code.gs) file.
9. Copy the entire `Code.gs` file.
10. Return to the Apps Script editor and paste the code into the `Code.gs` editor.
11. At the top of the code, replace `REPLACE_WITH_YOUR_OWN_RANDOM_KEY_AT_LEAST_32_CHARACTERS` with a random key of at least 32 letters and numbers.
12. Keep the private key somewhere only you can see.
13. Click the “Save project” icon at the top of Apps Script.
14. Select `setupFinanceManager` in the function menu at the top.
15. Click “Run”.
16. On Google's permission screen, choose the account that owns your spreadsheet.
17. Click “Allow” so the script can create and update tabs in your Sheet.
18. Return to the spreadsheet window.
19. Check that these tabs appeared: `accounts`, `journal`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, and `archives`.
20. Return to the Apps Script editor and click “Deploy” at the top right.
21. Click “New deployment” in the menu.
22. Click the gear icon beside “Select type”.
23. Select “Web app” from the type list.
24. Under “Execute as”, select “Me”.
25. Under “Who has access”, select “Anyone”.
26. Click “Deploy”.
27. If Google shows an authorization screen, click “Authorize access”.
28. Choose your account in Google's account list.
29. Click “Allow” on the permission screen.
30. Click “Copy” on the deployment-complete screen to copy the Web app URL.
31. Add `?fmkey=` to the end of the URL.
32. Paste your private key after `?fmkey=`.
33. Open the Ledgerly app.
34. Click the gear icon at the top right to open “Settings / Sync”.
35. Paste the complete URL into “Apps Script Web App URL”.
36. Click “Sync now”.
37. Wait for the status line to show “Sync completed”.
38. Check that the status line shows the last sync time and record count.

### 後續同步與故障排除 / Later sync and troubleshooting

- **再次同步：**在 app 按齒輪 > 檢查私人網址 > 按「立即同步」。 / **Sync later:** Click the gear > check the private URL > click “Sync now”.
- **解除連線：**按「解除連線」；這只移除本機儲存的網址，不會刪除瀏覽器或試算表資料。 / **Disconnect:** Click “Disconnect”; this only removes the URL saved in the browser, not app or Sheet records.
- **網址貼錯：**重新從「部署」複製以 `/exec` 結尾的網址，並確認有 `?fmkey=` 和私人金鑰；不要用 `/dev` 測試網址。 / **Wrong URL:** Copy the `/exec` URL again and include `?fmkey=` and the key; do not use `/dev`.
- **Anyone 存取未設定：**按「部署」>「管理部署作業」，確認類型是「網頁應用程式」、存取是「任何人」、執行身分是「我」。 / **Anyone access missing:** Click “Deploy” > “Manage deployments” and check type “Web app”, access “Anyone”, and execution “Me”.
- **分頁名稱遭變更：**改回精確名稱 `accounts`, `journal`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, `archives`。大小寫也要一致。 / **A tab was renamed:** Restore the exact names above, including capitalization.
- **改碼後仍是舊版：**按「部署」>「管理部署作業」> 編輯圖示 > 選「新版本」>「部署」。 / **Old code still runs:** Click “Deploy” > “Manage deployments” > edit icon > “New version” > “Deploy”.
- **金鑰外洩：**在 `Code.gs` 換新金鑰並部署新版本，再貼上新網址；單按 Disconnect 不會使舊金鑰失效。 / **Key exposed:** Change it in `Code.gs`, deploy a new version, and paste the new URL; Disconnect alone does not invalidate the old key.
- **同步失敗：**本機資料會保留。不要清除瀏覽器資料；修正網址或分頁後再試。 / **Sync failure:** Local data is kept. Do not clear browser data; fix the URL or tabs and retry.

完整故障排除與解除連線步驟見 [`SETUP_GOOGLE_SHEETS.md`](SETUP_GOOGLE_SHEETS.md)。Google 官方說明：[Web Apps](https://developers.google.com/apps-script/guides/web)、[HTML Service](https://developers.google.com/apps-script/guides/html)、[Spreadsheet service](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app)。

## 使用可攜式 AI skill / Use the portable AI skill

1. Import [`SKILL.md`](SKILL.md) into the assistant's Skills/custom-instructions area, or upload the file.
2. Tell the assistant the period and task, such as reconciling, de-duplicating, categorizing, or preparing a monthly close.
3. Provide only the relevant personal statements, wallet records, and daily entries. Reconciliation needs date, currency, amount, and channel. Do not provide passwords or bank login details.
4. Ask for matched, unmatched, duplicate-skipped, and unresolved counts before month-end close. Explicitly confirm any recurring item that differs by more than 10%.
5. Review the assistant's output. Never commit private records or exports to this public repository.

1. 將 [`SKILL.md`](SKILL.md) 匯入 AI 助理的 Skills／自訂指示區，或直接上傳檔案。
2. 告訴助理期間及工作，例如對帳、去重、分類或準備月結。
3. 只提供相關的個人月結單、電子錢包紀錄及每日記帳。對帳需要日期、幣別、金額及渠道。不要提供密碼或銀行登入資料。
4. 月結前要求助理回報已配對、未配對、跳過重複及未解決筆數。週期項目與預期差異超過 10% 時要明確確認。
5. 檢查助理輸出。不要把私人資料或匯出檔提交到公開 repository。

## Data layout and source notes

The Apps Script prepares these tabs: `accounts`, `journal`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, and `archives`. The `record_json` column preserves the complete app record; other columns show the record fields where available. A sync replaces each app-managed tab's rows with the browser snapshot. The Apps Script runs under the user's own account against the user's own spreadsheet; setup keys and URLs are not stored in this repository.

For browser communication, Apps Script Content Service responses redirect to a one-time `script.googleusercontent.com` URL, and its documented JSONP mode is intended for read-only, non-sensitive output. This project therefore uses an Apps Script HTML Service bridge for data transfer rather than placing finance records in a URL or relying on a direct cross-origin JSON response. See Google's [Content Service guide](https://developers.google.com/apps-script/guides/content), [Web Apps guide](https://developers.google.com/apps-script/guides/web), and [HTML Service guide](https://developers.google.com/apps-script/guides/html).
