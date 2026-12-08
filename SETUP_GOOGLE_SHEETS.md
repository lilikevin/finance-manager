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

### 之後同步或解除連線

1. 在 app 右上角按齒輪。
2. 確認「Apps Script 網頁應用程式網址」仍是你的私人網址。
3. 按「立即同步」。
4. 要在此瀏覽器解除連線時，按「解除連線」。
5. 如要日後再次同步，把私人網址貼回欄位。
6. 按「立即同步」。

「解除連線」只移除此瀏覽器儲存的網址，不會刪除瀏覽器內資料，也不會刪除試算表內容。每次同步會用瀏覽器內的完整資料取代 app 管理分頁的列；同步前請確認瀏覽器內是你要保留的版本。 / “Disconnect” only removes the saved URL from this browser. It does not delete browser records or Sheet contents. Each sync replaces the rows in app-managed tabs with the full browser snapshot. Before syncing, make sure the browser has the version you want to keep.

### 常見問題

- **網址貼錯或不完整：**請重新從 Apps Script 的「部署」畫面複製以 `/exec` 結尾的網址，並確認最後有 `?fmkey=` 和你自己的私人金鑰。不要使用測試網址 `/dev`。
- **沒有回覆或顯示無法存取：**在 Apps Script 按「部署」>「管理部署作業」，確認部署類型是「網頁應用程式」，「誰可以存取」是「任何人」，而且「以誰的身分執行」是「我」。
- **公司／學校帳戶沒有「任何人」選項：**帳戶管理員可能禁止公開網頁應用程式。請改用你個人 Google 帳戶建立自己的試算表和 Apps Script。
- **試算表分頁遭更名：**請把分頁名稱改回完全相同的英文名稱：`accounts`、`journal`、`statements`、`statementLines`、`recurring`、`policies`、`tax`、`valuations`、`points`、`archives`。大小寫也必須一致。
- **修改 Apps Script 後仍在執行舊版：**按「部署」>「管理部署作業」，選擇目前部署並按編輯圖示，版本選「新版本」，再按「部署」。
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

### Sync later or disconnect

1. Click the gear icon at the top right of the app.
2. Check that “Apps Script Web App URL” still contains your private URL.
3. Click “Sync now”.
4. To disconnect this browser, click “Disconnect”.
5. To sync again later, paste the private URL back into the field.
6. Click “Sync now”.

“Disconnect” only removes the URL saved in this browser. It does not delete browser records or Sheet contents. Each sync replaces the rows in app-managed tabs with the full browser snapshot. Before syncing, make sure the browser has the version you want to keep.

### Common problems

- **Wrong or incomplete URL:** Copy the URL again from the Apps Script “Deploy” screen. It must end in `/exec` and include `?fmkey=` followed by your private key. Do not use the test URL ending in `/dev`.
- **No reply or access denied:** In Apps Script, click “Deploy” > “Manage deployments”. Check that the type is “Web app”, “Who has access” is “Anyone”, and “Execute as” is “Me”.
- **“Anyone” is not available:** Your work or school account administrator may block public web apps. Use your own personal Google account to create your spreadsheet and Apps Script.
- **A Sheet tab was renamed:** Rename it back to the exact names: `accounts`, `journal`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, and `archives`. Capitalization must match.
- **Code changes do not appear:** Click “Deploy” > “Manage deployments”, select the current deployment, click its edit icon, choose “New version”, and click “Deploy”.
- **Private key lost or exposed:** Replace the key in `Code.gs`, save, and deploy a new version. Then paste the new URL in the app. “Disconnect” alone does not invalidate an exposed key.
- **A sync fails:** The app keeps its local records. Do not clear browser data; fix the URL or tab names and try again.

## 官方說明 / Official Google help

- [Apps Script Web Apps](https://developers.google.com/apps-script/guides/web)
- [HTML Service](https://developers.google.com/apps-script/guides/html)
- [Spreadsheet service](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app)
- [Lock service](https://developers.google.com/apps-script/reference/lock)
