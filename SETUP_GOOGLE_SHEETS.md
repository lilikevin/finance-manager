# Google Sheets 同步設定指南 / Google Sheets Sync Setup Guide

本指南只需設定一次。請使用你自己的 Google 帳戶和試算表。資料不會傳到公開 GitHub repository。安裝後，app 會把目前瀏覽器中的資料複製到你自己的試算表；每次同步都會以瀏覽器資料取代 app 管理分頁的內容。試算表中的手動修改不會匯入 app。 / Set this up once with your own Google account and spreadsheet. Your records are not sent to the public GitHub repository. The app copies this browser's records to your Sheet; each sync replaces the contents of the app-managed tabs. Edits made in the Sheet are not imported back into the app.

**安全提醒：**同步網址內含私人金鑰。不要把完整網址傳給別人、貼到公開地方或提交到 GitHub。Apps Script 會設為可由任何知道網址的人開啟，所以私人金鑰不可外洩。 / **Security:** The sync URL contains a private key. Do not share it, post it publicly, or commit it to GitHub. The Apps Script web app is set so anyone with the URL can open it, so keep the private key secret.

## 繁體中文

### 第一次設定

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

### 之後同步或解除連線

1. 在 app 右上角按齒輪。
2. 確認「Apps Script 網頁應用程式網址」仍是你的私人網址。
3. 按「立即同步」。
4. 要在此瀏覽器解除連線時，按「解除連線」。
5. 如要日後再次同步，把私人網址貼回欄位。
6. 按「立即同步」。
7. 若同步中途失敗，閱讀畫面提示，確認 Apps Script 是否已還原所有原有分頁。

「解除連線」只移除此瀏覽器儲存的網址，不會刪除瀏覽器內資料，也不會刪除試算表內容。每次同步會用瀏覽器內的完整資料取代 app 管理分頁的列；同步前請確認瀏覽器內是你要保留的版本。 / “Disconnect” only removes the saved URL from this browser. It does not delete browser records or Sheet contents. Each sync replaces the rows in app-managed tabs with the full browser snapshot. Before syncing, make sure the browser has the version you want to keep.

### 月結前檢查每個來源

1. 在 Ledgerly 開啟「收支」。
2. 在「月結來源清單」選擇結算月份。
3. 逐一查看預期來源，狀態會顯示「已匯入」、「缺少」或「已排除」。
4. 如要匯入月結單，按該帳戶列的「匯入月結單 CSV」。
5. 選擇屬於該月份的 CSV 檔；CSV 必須包含 `date`、`amount` 和 `currency` 欄。
6. 確認匯入有效資料後，該來源會顯示「已匯入」。
7. 如某帳戶當月沒有月結單，按「本月排除帳戶」。
8. 輸入排除原因；留空不能排除，原因會顯示在月結清單。
9. 確認清單沒有「缺少」來源，並完成所有未對帳紀錄。
10. 按「匯出完整工作區備份」，並保存 JSON 檔。
11. 按「封存本月」；如仍有缺少、未對帳項目或未匯出備份，按鈕會被停用。
12. 查看封存後的來源狀態快照；已封存月份的來源清單不會再修改。

### 電子錢包匯入及核對

1. 準備錢包 CSV，至少要有 `date`、`amount` 及 `currency` 欄。
2. 如有資料，將 `source`（AlipayHK、WeChat Pay 等平台名稱）和 `merchant`（實際商店名稱）分開放在兩欄。
3. 如有多個錢包，加入 `wallet_account` 欄，填入應用程式「帳戶」內相同的錢包名稱。
4. 在 Ledgerly 開啟「每日記帳」。
5. 按「匯入電子錢包 CSV」，再選擇準備好的檔案。
6. 如有略過的紀錄，向下查看「匯入後略過、待檢查的紀錄」清單；不要只看短暫出現的訊息。
7. 逐筆比較日期、金額、來源、商戶及清單所列的可能重複紀錄。
8. 確定是同一筆消費時，按「確認為重複／移除清單」。
9. 確定是另一筆消費時，按「還原為另一筆紀錄」。同一天同金額但不同商店的消費要分開保留。
10. 匯入 AlipayHK* 或 WeChat Pay 的月結單明細時，只有日期、金額、幣別、錢包帳戶及商戶相符且只有一個候選，程式才會自動配對。
11. 如有多筆候選或商戶不同，程式會保留未配對。按「配對」，核對來源和商戶，選擇正確明細並輸入原因。
12. `KPAY*`／`KPayHKG*` 是支付閘道，不是電子錢包。星號後的文字是實際商戶；程式會把它保留為直接信用卡消費的商戶／分類，不會當成錢包紀錄。
13. `OCL*OCTOPUS` 增值是信用卡轉帳到八達通錢包，不是支出。若清單顯示現有轉帳，按「連結至現有轉帳」並選擇正確的一筆；否則按「建立轉帳」，再選一個信用卡帳戶和一個八達通錢包。重複匯入時，只有確定是同一筆增值才按「確認為重複／移除清單」；另一筆增值則按「建立轉帳」。
14. 只有 AlipayHK*、WeChat Pay、PAYME 和 OCL*OCTOPUS 增值屬錢包相關項目；不要將 KPAY 當作錢包。

### 每次同步：預覽、匯出備份、最後確認

1. 在 Ledgerly 開啟「設定／同步」。
2. 按「立即同步」。
3. 閱讀只讀預覽中的所有分頁名稱、試算表現有列數和即將寫入列數。
4. 按「匯出備份」。
5. 把下載的 JSON 檔保存到安全位置。
6. 等候畫面顯示備份已匯出。
7. 按「繼續至最後確認」。
8. 再次逐一核對所有分頁及兩組列數。
9. 如不想繼續，按「取消 — 不要同步」。
10. 只有確認備份安全、而且同意覆寫後，才按「我已匯出備份 — 覆寫這些分頁並立即同步」。
11. 等待狀態列顯示完成時間和同步筆數。
12. 如試算表在預覽後被修改，重新開始同步並重新查看列數；舊預覽不會覆寫。
13. 如同步失敗，本機瀏覽器資料不會被清除；先修正問題，再重新預覽。

### 轉帳、匯率與變更紀錄

1. 在 Ledgerly「帳戶」新增轉帳涉及的兩個帳戶，並設定幣別。
2. 開啟「轉帳」。
3. 按「新增轉帳」。
4. 選擇「內部轉帳」或「信用卡還款」。
5. 選擇轉出帳戶和轉入帳戶，輸入兩邊的金額。
6. 信用卡還款的轉入帳戶必須是信用卡類型。
7. 跨幣別時輸入匯率和兌換日期，再按「儲存紀錄」。
8. 確認介面只建立一筆含兩個連結方向的轉帳；此筆不會計入收入、支出或現金流。
9. 在「設定／同步」的「總額本位幣」選單選擇幣別，例如 HKD，再按「儲存本位幣」。
10. 快速記帳及收入／支出表單的日期會預設為今天；新增帳戶、記帳、週期支出、保險或估值時，幣別會預設為已選的本位幣。只有不同幣別才更改幣別。
11. 輸入其他幣別記帳時，提供兌成本位幣的匯率；缺少匯率的紀錄會明確標示。
12. 匯入紀錄後，按「更改分類」或「更改狀態」，並輸入變更原因。
13. 配對紀錄時輸入原因；按「歷史紀錄」可查看原值、新值、原因和時間。
14. 按「還原至先前值」並輸入原因可還原單項或整組配對。

提示：任何新增對話框都可按「取消」或右上角「×」直接關閉；即使必填欄位未填完，也不會跳出輸入錯誤。

### 完整工作區備份及還原

1. 月結前，在月結清單按「匯出完整工作區備份」。
2. 將下載的 JSON 檔存放在安全位置；匯出前月結按鈕不會啟用。
3. 每次同步時，在預覽畫面按「匯出備份」；檔案包括本機工作區和試算表現有資料。
4. 備份包括帳戶、記帳、轉帳、月結單、週期支出、保險、稅務、估值、設定及變更歷史。
5. 由於備份可能含私人 Apps Script 網址和金鑰，請勿分享或放到 GitHub。
6. 要還原時，開啟「設定／同步」。
7. 在「從快照還原」選擇之前下載的 JSON 檔。
8. 確認要取代此瀏覽器內的工作區資料。
9. 檢查還原結果；還原只改本機，不會自動改動 Google 試算表。
10. 如要將還原的資料同步到試算表，重新按「立即同步」，檢查預覽，匯出備份，再完成最後覆寫確認。

### 常見問題

- **網址貼錯或不完整：**請重新從 Apps Script 的「部署」畫面複製以 `/exec` 結尾的網址，並確認最後有 `?fmkey=` 和你自己的私人金鑰。不要使用測試網址 `/dev`。
- **沒有回覆或顯示無法存取：**在 Apps Script 按「部署」>「管理部署作業」，確認部署類型是「網頁應用程式」，「誰可以存取」是「任何人」，而且「以誰的身分執行」是「我」。
- **公司／學校帳戶沒有「任何人」選項：**帳戶管理員可能禁止公開網頁應用程式。請改用你個人 Google 帳戶建立自己的試算表和 Apps Script。
- **試算表分頁遭更名：**請把分頁名稱改回完全相同的英文名稱：`accounts`、`journal`、`transfers`、`statements`、`statementLines`、`recurring`、`policies`、`tax`、`valuations`、`points`、`archives`、`sourceChecks`、`changeLog`。大小寫也必須一致。
- **修改 Apps Script 後仍在執行舊版：**按「部署」>「管理部署作業」，更新 `Code.gs` 後，先選 `setupFinanceManager` 並按「執行」確認建立 `sourceChecks`、`changeLog` 分頁。然後選擇目前部署並按編輯圖示，版本選「新版本」，再按「部署」。
- **私人金鑰遺失或外洩：**在 `Code.gs` 換一個新的私人金鑰、儲存並重新部署新版本，再在 app 貼上新的網址。只按「解除連線」不會令外洩的金鑰失效。
- **同步失敗：**app 會保留本機資料。先不要清除瀏覽器資料；修正網址或分頁名稱後再試一次。

## English

### First-time setup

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

### Sync later or disconnect

1. Click the gear icon at the top right of the app.
2. Check that “Apps Script Web App URL” still contains your private URL.
3. Click “Sync now”.
4. To disconnect this browser, click “Disconnect”.
5. To sync again later, paste the private URL back into the field.
6. Click “Sync now”.
7. If a sync fails midway, read the message and check whether Apps Script restored all original tabs.

“Disconnect” only removes the URL saved in this browser. It does not delete browser records or Sheet contents. Each sync replaces the rows in app-managed tabs with the full browser snapshot. Before syncing, make sure the browser has the version you want to keep.

### Check every source before monthly close

1. Open “Income / Expense” in Ledgerly.
2. Choose the month in “Monthly close source checklist”.
3. Review every expected source; its status is Imported, Missing, or Excluded.
4. To import a statement, click “Import statement CSV” on that account row.
5. Choose a CSV for that month; it must have `date`, `amount`, and `currency` columns.
6. Check that a successful import changes that source to Imported.
7. If an account has no statement that month, click “Exclude account this month”.
8. Enter a reason; a blank reason is rejected and the saved reason appears in the checklist.
9. Check that no source is Missing and resolve all unreconciled entries.
10. Click “Export full workspace backup” and save the JSON file.
11. Click “Close and archive month”; the button is disabled while a source is missing, an entry is unreconciled, or no backup has been exported.
12. Review the source-status snapshot saved with the archive; a closed month’s checklist is frozen.

### Import wallet records and check matches

1. Prepare a wallet CSV with at least `date`, `amount`, and `currency` columns.
2. When available, put `source` (the platform name, such as AlipayHK or WeChat Pay) and `merchant` (the actual shop) in separate columns.
3. If you have more than one wallet, add a `wallet_account` column with the same wallet name used in the app's **Accounts** page.
4. Open **Daily Journal** in Ledgerly.
5. Click **Import wallet CSV**, then choose the file.
6. If any rows were skipped, scroll down to **Imported rows skipped for review**. Do not rely only on the short message that appears after import.
7. Compare each row's date, amount, source, merchant, and the possible existing row listed beside it.
8. If it is the same purchase, click **Confirm duplicate / dismiss**.
9. If it is a different purchase, click **Restore as separate record**. Keep separate purchases, even when the date and amount are identical but the shops differ.
10. When importing AlipayHK* or WeChat Pay statement lines, the app auto-matches only when date, amount, currency, wallet account, and merchant are compatible and there is exactly one candidate.
11. If there are multiple candidates or different merchant names, the app leaves the row unmatched. Click **Match**, compare the source and merchant, select the right line, and enter a reason.
12. `KPAY*` / `KPayHKG*` is a payment gateway, not an e-wallet. The text after `*` is the actual merchant; the app preserves it as direct credit-card spending merchant/category, not as a wallet record.
13. `OCL*OCTOPUS` top-ups are transfers from a credit card to the Octopus wallet, not expenses. If the row appears in the review list with a matching transfer, click **Link to existing transfer** and select the correct one. Otherwise click **Create transfer**, then choose one credit-card account and one Octopus wallet. For a repeat-imported top-up, confirm it as a duplicate only if it is the same top-up; use **Create transfer** for another top-up.
14. Only AlipayHK*, WeChat Pay, PAYME, and OCL*OCTOPUS top-ups are wallet-related. Do not treat KPAY as a wallet.

### Before each sync: preview, export a backup, confirm

1. Open “Settings / Sync” in Ledgerly.
2. Click “Sync now”.
3. Read the read-only preview: every tab name, its current Sheet row count, and the number of rows to be written.
4. Click “Export backup”.
5. Save the downloaded JSON file somewhere safe.
6. Wait until the screen says the backup was exported.
7. Click “Continue to final confirmation”.
8. Check every tab name and both row counts again.
9. If you do not want to continue, click “Cancel — do not sync”.
10. Only after confirming the backup is safe and you agree to overwrite, click “I exported the backup — overwrite these tabs and sync now”.
11. Wait for the status line to show the completion time and record count.
12. If the Sheet changed after preview, start again and review the new counts; the stale preview will not overwrite it.
13. If sync fails, local browser data is not cleared; fix the problem and preview again.

### Transfers, exchange rates, and change history

1. In Ledgerly “Accounts”, add both accounts involved and set their currencies.
2. Open “Transfers”.
3. Click “Add transfer”.
4. Choose “Internal transfer” or “Credit card repayment”.
5. Choose the from and to accounts and enter both amounts.
6. The destination of a credit-card repayment must be an account of type Credit card.
7. For different currencies, enter the exchange rate and conversion date, then click “Save record”.
8. Check that one record contains both linked directions; it is excluded from income, expense, and cash flow.
9. In “Settings / Sync”, select a currency such as HKD from the “Base currency for totals” menu, then click “Save base currency”.
10. Quick-entry and income/expense forms default the date to today. New account, journal, recurring, insurance, and valuation forms default their currency to the selected base currency; change it only if the record uses another currency.
11. For journal entries in other currencies, enter the rate to the base currency; missing rates are flagged.
12. After import, click “Change category” or “Change status” and enter a reason.
13. Enter a reason when matching; click “History” to see old value, new value, reason, and time.
14. Click “Revert to previous value” and enter a reason to undo a field change or the complete linked match.

Tip: In any add-record dialog, click “Cancel” or the top-right “×” to close at any time. Required-field validation is skipped when closing.

### Full workspace backup and restore

1. Before monthly close, click “Export full workspace backup” in the close checklist.
2. Save the downloaded JSON file somewhere safe; the close button is unavailable until export.
3. Before each sync, click “Export backup” in the preview; it includes the browser workspace and existing Sheet data.
4. The backup includes accounts, journal, transfers, statements, recurring expenses, insurance, tax, valuations, settings, and change history.
5. The snapshot contains workspace records and display preferences, but does not contain the private Apps Script URL or key. Restoring it leaves the sync connection currently saved in this browser unchanged.
6. To restore, open “Settings / Sync”.
7. Choose the downloaded JSON file under “Restore from snapshot”.
8. Confirm replacing the workspace in this browser.
9. Check the restored data; restore changes only local data and does not write to Google Sheets.
10. To update the Sheet with restored data, click “Sync now”, review the preview, export a backup, then complete the final overwrite confirmation.
11. If a tab write fails, Apps Script attempts to restore the original contents of every managed tab.
12. Read the sync result. It says whether the restore succeeded; if restore failed, inspect every tab and use the exported backup to recover.

### Common problems

- **Wrong or incomplete URL:** Copy the URL again from the Apps Script “Deploy” screen. It must end in `/exec` and include `?fmkey=` followed by your private key. Do not use the test URL ending in `/dev`.
- **No reply or access denied:** In Apps Script, click “Deploy” > “Manage deployments”. Check that the type is “Web app”, “Who has access” is “Anyone”, and “Execute as” is “Me”.
- **“Anyone” is not available:** Your work or school account administrator may block public web apps. Use your own personal Google account to create your spreadsheet and Apps Script.
- **A Sheet tab was renamed:** Rename it back to the exact names: `accounts`, `journal`, `transfers`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, `archives`, `sourceChecks`, and `changeLog`. Capitalization must match.
- **Code changes do not appear:** Click “Deploy” > “Manage deployments”, select the current deployment, click its edit icon, update `Code.gs`, select `setupFinanceManager` and click “Run” to create the `transfers`, `sourceChecks`, and `changeLog` tabs, then edit the current deployment, choose “New version”, and click “Deploy”.
- **Private key lost or exposed:** Replace the key in `Code.gs`, save, and deploy a new version. Then paste the new URL in the app. “Disconnect” alone does not invalidate an exposed key.
- **A sync fails:** The app keeps its local records. Do not clear browser data; fix the URL or tab names and try again.

## 官方說明 / Official Google help

- [Apps Script Web Apps](https://developers.google.com/apps-script/guides/web)
- [HTML Service](https://developers.google.com/apps-script/guides/html)
- [Spreadsheet service](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app)
- [Lock service](https://developers.google.com/apps-script/reference/lock)
