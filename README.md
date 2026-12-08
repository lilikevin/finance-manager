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
19. 確認已出現 `accounts`、`journal`、`transfers`、`statements`、`statementLines`、`recurring`、`policies`、`tax`、`valuations`、`points`、`archives`、`sourceChecks`、`changeLog` 分頁。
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
37. 閱讀預覽表，逐一查看所有 app 管理分頁的試算表現有列數和即將寫入列數。
38. 按「匯出備份」。
39. 把下載的 JSON 備份檔保存在安全位置。
40. 確認畫面顯示「備份已匯出」。
41. 按「繼續至最後確認」。
42. 再次閱讀最後確認畫面中的分頁名稱和兩組列數。
43. 只有在你確定要取代這些分頁時，按「我已匯出備份 — 覆寫這些分頁並立即同步」。
44. 確認狀態列顯示同步完成、最後同步時間和同步筆數。

### 繁體中文：月結來源完整性檢查

1. 在 app 開啟「收支」。
2. 在「月結來源清單」選擇要結算的月份。
3. 查看清單中每個預期帳戶或月結單的狀態：已匯入、缺少或已排除。
4. 如有月結單，按該列的「匯入月結單 CSV」並選擇該月的 CSV 檔。
5. 確認 CSV 至少有 `date`、`amount`、`currency` 欄，且有效資料日期屬於所選月份。
6. 如該帳戶當月確實沒有月結單，按「本月排除帳戶」。
7. 輸入排除原因；原因不可留空，並會顯示在清單中。
8. 檢查每個來源都顯示「已匯入」或「已排除」，並先完成所有未對帳項目。
9. 如仍有「缺少」來源，先處理該來源；app 會停用月結按鈕並列明缺少項目。
10. 按「匯出完整工作區備份」，並把 JSON 檔存好。
11. 按「封存本月」完成月結；封存會保留來源狀態快照。

### English: monthly source completeness check

1. Open “Income / Expense” in the app.
2. Choose the month in “Monthly close source checklist”.
3. Review every expected account or statement and its status: Imported, Missing, or Excluded.
4. If you have a statement, click “Import statement CSV” on that row and choose that month’s CSV file.
5. Check that the CSV has at least `date`, `amount`, and `currency` columns and that valid entries are dated in the selected month.
6. If that account truly has no statement for the month, click “Exclude account this month”.
7. Enter a reason; it cannot be blank and will appear in the checklist.
8. Check that every source is Imported or Excluded, and resolve all unreconciled items.
9. If any source is still Missing, resolve it first; the app disables the close button and lists the missing items.
10. Click “Export full workspace backup” and save the JSON file.
11. Click “Close and archive month”; the archive keeps a snapshot of the source statuses.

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
19. Check that these tabs appeared: `accounts`, `journal`, `transfers`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, `archives`, `sourceChecks`, and `changeLog`.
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
37. Read the preview table and check every app-managed tab’s current Sheet row count and the number of rows to be written.
38. Click “Export backup”.
39. Save the downloaded JSON backup file somewhere safe.
40. Check that the screen says “Backup exported”.
41. Click “Continue to final confirmation”.
42. Read the tab names and both row counts again on the final confirmation screen.
43. Only if you want to replace those tabs, click “I exported the backup — overwrite these tabs and sync now”.
44. Check that the status line shows sync completion, the last sync time, and record count.

### 繁體中文：每次同步前的預覽和備份

1. 在「設定／同步」確認網址屬於你自己的試算表。
2. 按「立即同步」以取得只讀預覽；此時尚未更改試算表。
3. 逐一查看每個分頁的現有列數和即將寫入列數。
4. 按「匯出備份」，把本機資料和試算表分頁匯出成 JSON 檔。
5. 把下載的備份檔存放在安全位置。
6. 按「繼續至最後確認」。
7. 再次核對畫面列出的分頁和列數。
8. 如不想覆寫，按「取消 — 不要同步」；不會進行同步。
9. 只有在已備份且確認覆寫內容後，才按「我已匯出備份 — 覆寫這些分頁並立即同步」。
10. 若試算表在預覽後有變更，app 會拒絕過期預覽；重新開始同步並檢查新列數。
11. 若同步失敗，本機資料仍會保留；修正問題後再重新預覽。

### English: preview and back up before each sync

1. In “Settings / Sync”, check that the URL belongs to your own spreadsheet.
2. Click “Sync now” to get a read-only preview; the Sheet has not been changed yet.
3. Review the current and planned row counts for every app-managed tab.
4. Click “Export backup” to download a JSON file containing the browser data and Sheet tabs.
5. Save the downloaded backup somewhere safe.
6. Click “Continue to final confirmation”.
7. Check the listed tabs and row counts again.
8. If you do not want to overwrite, click “Cancel — do not sync”; no sync will occur.
9. Only after backing up and reviewing the overwrite, click “I exported the backup — overwrite these tabs and sync now”.
10. If the Sheet changed after preview, the app rejects the stale preview; start again and review the new counts.
11. If sync fails, local data remains; fix the problem and preview again.

### 後續同步與故障排除 / Later sync and troubleshooting

- **再次同步：**在 app 按齒輪 > 檢查私人網址 > 按「立即同步」。 / **Sync later:** Click the gear > check the private URL > click “Sync now”.
- **解除連線：**按「解除連線」；這只移除本機儲存的網址，不會刪除瀏覽器或試算表資料。 / **Disconnect:** Click “Disconnect”; this only removes the URL saved in the browser, not app or Sheet records.
- **網址貼錯：**重新從「部署」複製以 `/exec` 結尾的網址，並確認有 `?fmkey=` 和私人金鑰；不要用 `/dev` 測試網址。 / **Wrong URL:** Copy the `/exec` URL again and include `?fmkey=` and the key; do not use `/dev`.
- **Anyone 存取未設定：**按「部署」>「管理部署作業」，確認類型是「網頁應用程式」、存取是「任何人」、執行身分是「我」。 / **Anyone access missing:** Click “Deploy” > “Manage deployments” and check type “Web app”, access “Anyone”, and execution “Me”.
- **分頁名稱遭變更：**改回精確名稱 `accounts`, `journal`, `transfers`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, `archives`, `sourceChecks`、`changeLog`。大小寫也要一致。 / **A tab was renamed:** Restore the exact names above, including capitalization.
- **改碼後仍是舊版：**按「部署」>「管理部署作業」> 編輯圖示 > 選「新版本」>「部署」。修改本功能後也要更新 `Code.gs`，按「執行」重新執行 `setupFinanceManager()`，再部署新版本。 / **Old code still runs:** Update `Code.gs`, run `setupFinanceManager()` again, then click “Deploy” > “Manage deployments” > edit icon > “New version” > “Deploy”.
- **金鑰外洩：**在 `Code.gs` 換新金鑰並部署新版本，再貼上新網址；單按 Disconnect 不會使舊金鑰失效。 / **Key exposed:** Change it in `Code.gs`, deploy a new version, and paste the new URL; Disconnect alone does not invalidate the old key.
- **同步失敗：**本機資料會保留。不要清除瀏覽器資料；修正網址或分頁後再試。 / **Sync failure:** Local data is kept. Do not clear browser data; fix the URL or tabs and retry.

完整故障排除與解除連線步驟見 [`SETUP_GOOGLE_SHEETS.md`](SETUP_GOOGLE_SHEETS.md)。Google 官方說明：[Web Apps](https://developers.google.com/apps-script/guides/web)、[HTML Service](https://developers.google.com/apps-script/guides/html)、[Spreadsheet service](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app)。

## 轉帳、匯率、變更歷史與完整備份 / Transfers, FX, change history and full backup

### 繁體中文：轉帳與信用卡還款

1. 先在「帳戶」新增轉出與轉入帳戶，並選好每個帳戶的幣別。
2. 開啟「轉帳」。
3. 按「新增轉帳」。
4. 選擇「內部轉帳」或「信用卡還款」。
5. 選擇轉出帳戶和轉入帳戶，輸入轉出及轉入金額。
6. 信用卡還款時，轉入帳戶必須是類型為「信用卡」的帳戶。
7. 如兩邊幣別不同，輸入匯率及兌換日期；這筆紀錄會保留兩邊金額與幣別。
8. 按「儲存紀錄」；兩個方向會以同一個連結編號存在一筆轉帳，不需再建立第二筆收入或支出。
9. 到「收入／支出」和「總覽」確認：轉帳及還款不計入收入、支出或現金流，也不會進入收入／支出月結 CSV。

### English: transfers and credit-card repayments

1. Add the source and destination accounts in “Accounts”, with each account’s currency.
2. Open “Transfers”.
3. Click “Add transfer”.
4. Select “Internal transfer” or “Credit card repayment”.
5. Choose the from and to accounts and enter both amounts.
6. For a credit-card repayment, the destination account must have type “Credit card”.
7. If the currencies differ, enter the exchange rate and conversion date; the record keeps both amounts and currencies.
8. Click “Save record”; both directions are represented by one linked transfer record—do not create a second income or expense entry.
9. Check “Income / Expense” and “Overview”: transfers and repayments are excluded from income, expense, cash flow and monthly income/expense CSV exports.

### 繁體中文：本位幣和變更歷史

1. 在「設定／同步」的「總額本位幣」選單，選擇本位幣，例如 HKD。
2. 按「儲存本位幣」。
3. 快速記帳及收入／支出表單的日期會預設為今天；新增帳戶、記帳、週期支出、保險或估值時，幣別欄會預設為本位幣。只有不同幣別才更改幣別代碼。
4. 記錄不同幣別的收支時，在「匯率（兌成本位幣）」欄輸入換算率；未輸入的項目會標示尚需匯率，不會假裝已換算。
5. 匯入後如要更改分類，按該筆的「更改分類」，輸入新分類及原因。
6. 更改狀態或配對時，輸入原因後才會套用。
7. 按「歷史紀錄」查看原值、新值、原因和時間。
8. 按「還原至先前值」並輸入原因，可還原整組配對或該項變更；如紀錄再有變更，舊還原按鈕會停用。

提示：任何新增對話框都可按「取消」或右上角「×」直接關閉；即使必填欄位未填完，也不會跳出輸入錯誤。

### English: base currency and change history

1. In “Settings / Sync”, choose a base currency such as HKD from the “Base currency for totals” menu.
2. Click “Save base currency”.
3. Quick-entry and income/expense forms default the date to today. New account, journal, recurring, insurance, and valuation forms default their currency to the selected base currency; change it only when the record uses another currency.
4. For a journal entry in another currency, enter its rate to the base currency; entries without a rate are flagged and are not silently converted.
5. After import, click “Change category” on a record to enter a new category and reason.
6. A reason is also required before changing a status or matching/pairing entries.
7. Click “History” to see the old value, new value, reason, and time.
8. Click “Revert to previous value” and enter a reason to undo the change or linked match as a group; an outdated revert button is disabled if the record has changed again.

Tip: In any add-record dialog, click “Cancel” or the top-right “×” to close at any time. Required-field validation is skipped when closing.

### 繁體中文：匯出完整備份及還原

1. 月結前，在月結清單按「匯出完整工作區備份」。
2. 將 JSON 檔保存在安全位置；封存按鈕要在本次工作階段完成備份後才可使用。
3. 每次 Google Sheets 同步時，也要在預覽畫面按「匯出備份」；檔案同時含本機工作區快照及目前試算表分頁資料。
4. 備份包含帳戶、記帳、轉帳、月結單及明細、週期支出、保險、稅務、估值、積分、封存、來源檢查、變更歷史及設定。
5. 備份可能包含私人同步網址和金鑰；請勿傳送或上載至公開 repository。
6. 要還原時，開啟「設定／同步」，在「從快照還原」選取 JSON 檔。
7. 確認還原；這會取代目前瀏覽器中的本機工作區，但不會更改 Google 試算表。
8. 還原後檢查帳戶、記帳、轉帳和設定；如要更新試算表，重新執行預覽、匯出備份及最後覆寫確認流程。

### English: export and restore a complete backup

1. Before monthly close, click “Export full workspace backup” in the close checklist.
2. Save the JSON file somewhere safe; the close button becomes available only after the backup is exported in the current session.
3. Before each Google Sheets sync, also click “Export backup” in the preview; that file includes the workspace snapshot and current Sheet-tab data.
4. The snapshot covers accounts, journal, transfers, statements and lines, recurring items, insurance, tax, valuations, points, archives, source checks, change history, and settings.
5. The backup may contain your private sync URL and key; do not share it or upload it to a public repository.
6. To restore, open “Settings / Sync” and choose a JSON file under “Restore from snapshot”.
7. Confirm the restore; it replaces this browser’s local workspace but does not change Google Sheets.
8. Check accounts, journal, transfers and settings after restore. To update the Sheet, repeat preview, backup export and final overwrite confirmation.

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

The Apps Script prepares these tabs: `accounts`, `journal`, `transfers`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, `archives`, `sourceChecks`, and `changeLog`. The `record_json` column preserves the complete app record; other columns show the record fields where available. A sync replaces each app-managed tab's rows with the browser snapshot. The Apps Script runs under the user's own account against the user's own spreadsheet; setup keys and URLs are not stored in this repository.

For browser communication, Apps Script Content Service responses redirect to a one-time `script.googleusercontent.com` URL, and its documented JSONP mode is intended for read-only, non-sensitive output. This project therefore uses an Apps Script HTML Service bridge for data transfer rather than placing finance records in a URL or relying on a direct cross-origin JSON response. See Google's [Content Service guide](https://developers.google.com/apps-script/guides/content), [Web Apps guide](https://developers.google.com/apps-script/guides/web), and [HTML Service guide](https://developers.google.com/apps-script/guides/html).
