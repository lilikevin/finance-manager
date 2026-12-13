# Ledgerly — Personal Finance Manager

## English

Ledgerly is a reusable personal-finance workspace that starts with empty data. It runs in a browser, stores records in that browser, and can copy a full workspace snapshot to a Google Sheet owned by the user. This repository contains application structure and instructions only; never add personal financial records, private deployment URLs, access keys, or exported backups.

**Regional scope:** The author designed Ledgerly around the Hong Kong context, including Hong Kong financial products, terminology, and common practices. Before using it elsewhere, localize and verify the applicable products, currencies, payment channels, dates, tax rules, terminology, and legal or regulatory requirements. Do not rely on the Hong Kong credit-card guide outside Hong Kong without reviewing and replacing its references.

### Features

- **Overview and accounts:** Track account labels, types, currencies, and totals for deposits, credit cards, mortgages, insurance, investments, retirement accounts, and wallets. No account or card numbers are needed.
- **Confirmed and estimated balances:** Save each account's last confirmed balance and date. The app separately estimates a dated balance from linked journal entries and transfers after that date. Card and mortgage balances use positive amounts owed: purchases add to the balance, while refunds and repayments reduce it. Wallet spending reduces a wallet balance. Estimates skip mismatched currencies and never count statement lines as extra transactions.
- **Daily Journal:** Use Quick entry for a shorter form with today's date and remembered preferences. Optional fields stay out of the way. Statement matching uses date, amount, channel, and currency; it auto-matches only unique one-to-one candidates. Ambiguous rows are left for review, and already-paired entries cannot be reused.
- **Income and expenses:** Review totals by category and currency. Unlike currencies are never added together.
- **Wallet imports and matching:** Date/amount/currency collisions are never silently discarded. Skipped rows stay in a visible review list with the possible duplicate, source, and merchant; confirm or restore each row. Source/aggregator and final merchant are stored separately. AlipayHK and WeChat Pay lines auto-match only when date, amount, currency, wallet account, and merchant are compatible and the pair is unique; ambiguous or different-merchant cases require manual review. KPAY/KPayHKG* is a card-payment gateway, not a wallet; its merchant after `*` is retained as the direct card-spending merchant/category. OCL*OCTOPUS top-ups are transfers between a credit-card account and an Octopus wallet, never expenses. Only AlipayHK*, WeChat Pay, PAYME, and OCL*OCTOPUS are treated as wallet-related.
- **Recurring expenses:** Generate due entries on demand. A difference of 10% or less from the expected amount may be recorded automatically as pending reconciliation; a difference above 10% requires explicit confirmation. Early or duplicate generation is blocked.
- **Insurance and valuation:** Track renewal and premium reminders and address-free valuation histories. “Bank-provided” means a value the user recorded from elsewhere; there is no live bank connection.
- **Tax, statements, and points:** Track tax periods, statement dates, and credit-card point expiries.
- **Monthly close:** Check every expected account/statement as Imported, Missing, or Excluded. Exclusion requires a reason. Missing sources, unlinked reconciliation statuses, unclassified entries, and missing base-currency rates block close. A month with no journal transactions cannot be archived. The CSV includes source and statement-line rows plus the exchange rate and converted amount used for each journal total.
- **Google Sheets copy:** Preview the app-managed tabs and row counts, export a backup, and explicitly confirm before overwriting. The app remains usable offline; failed syncs do not clear local data.
- **Accessibility:** Large-text mode, higher-contrast text, larger touch targets, visible keyboard focus, a skip link, and mobile navigation that wraps without horizontal scrolling.
- **Credit Card Guide:** A new generic Hong Kong card reference covers 14 products, category recommendations, card-specific terms, expiry/pending flags, DCC/CBF notes, and an estimate-only offer-quota tracker. The SC A. Point AlipayHK cross-border offer has a 600,000 bonus-point tracker for the supplied end date of 2027-02-28; the 2026-12-01 start is inferred from the prior offer end. The issuer page confirms the 18X/20X earn and cross-border method, but linked detailed terms still show the previous offer ending 2026-11-30, so the renewal date/cap remain explicitly user-provided pending updated issuer terms. No cards are preselected. Users can select held cards, link credit-card accounts, edit reference terms, set their own Visa Signature bonus category, and use a cap-segmented calculator. The Red designated-merchant counter matches the Merchant field without regard to letter case. Miles are compared using the stated HK$0.10-per-mile assumption; issuer records prevail over app estimates.
- **Language:** The app interface supports English and Traditional Chinese, including the card guide.

### Start using the app

1. Open `index.html` in a current browser. No build step is required.
2. Confirm that the workspace is empty, then add only your own records.
3. Choose the base currency in **Settings / Sync**. New record forms use it as their currency default; quick-entry and income/expense forms use today's date by default.
4. Use Quick entry for daily records. Cancel or close a dialog with its top-right X at any time; closing does not trigger required-field validation.
5. Keep your browser profile under your control. Browser `localStorage` is not encrypted.

### Confirmed balances and statement reconciliation

1. Open **Accounts** and choose **Add account**.
2. Enter a non-identifying account label, type, currency, last confirmed balance, and the date shown on the statement or when you checked the balance.
3. Save the account. The **Last confirmed** amount and date remain separate from the **Estimated balance** and its **Estimate as of** date.
4. When adding or importing a journal entry, choose the account under **Balance account (optional)**. Leave it blank if you do not know which account changed; that entry will not affect an account estimate.
5. For a deposit or wallet, recorded expenses reduce the estimate and recorded income increases it. For a credit card or mortgage, expenses increase the amount owed, while income/refunds and repayments reduce it.
6. Record an internal transfer or card repayment once in **Transfers**. Its two linked sides affect the relevant account estimates without becoming income or expense.
7. When a statement arrives, import its transaction rows as statement evidence. The app matches unique compatible rows by date, amount, currency, channel, and known account/wallet identity. Ambiguous rows stay for review.
8. Do not add a second journal entry for a transaction already entered from a message, receipt, or daily note. Compare date, amount, currency, channel, and account first. Cancel a suspected duplicate, then match the statement line to the existing journal entry.
9. If the CSV includes `closing_balance` (or `statement_balance` / `ending_balance`), `balance_date` (or `statement_date` / `as_of_date`), and a known account, the app checks the currency and compares the closing figure with the estimate. It then saves that statement balance as the new confirmed anchor. Repeated values are accepted only when amount, date, currency, and account agree.
10. Review any displayed difference. Add a missing transaction or check for fees, interest, refunds, or timing differences. The app records the difference for review instead of silently changing recorded transactions.
11. Enter a reason when marking a difference reviewed. After confirming a new balance, later estimates start from that balance and date.
12. If the closing amount, date, account, or currency conflicts within the file, or the statement is older than the current confirmed balance, the app does not replace the anchor. Check the statement and enter the confirmed figure from **Accounts** only when appropriate.

**Public demo warning:** GitHub Pages is for an empty demonstration only. Do not enter real financial data or paste a private sync URL containing `?fmkey=` into the public demo. Browser data is stored locally and is not uploaded to GitHub; pages on the same origin in the same browser profile may share that local storage.

### Credit-card guide and quota tracking

1. Open **More** and choose **Credit Card Guide**.
2. Check **I hold this card** only for cards you actually hold. All cards start unselected.
3. In **Accounts**, add a credit-card account using a non-identifying label and no card number.
4. In the guide, link each held card to its matching local credit-card account.
5. In **Daily Journal**, record card purchases as **Expense** and select the linked **Card account** under **Optional details**. Add the merchant and a useful category when known.
6. Choose a month in **Offer quota tracker** to view historical monthly, quarterly, annual, half-year, or Jul–Jun periods. The app counts only journal entries linked to the selected card account.
7. For HSBC Red’s designated-merchant counter, enter the merchant in the **Merchant** field. The comparison ignores uppercase/lowercase differences.
8. Select your own HSBC Visa Signature 5X category only if the issuer registration is active. The default is blank.
9. Expand a card’s **View / edit reference card details** section to update your local copy of its terms. Changes stay in this browser and sync only to your own Sheet if you choose to sync.
10. In **Quick reward calculator**, choose category, card, purchase month, and amount. Review the segments inside and above any known cap. Unknown rates stay labelled as unknown.
11. Treat all counters as estimates. Issuer statements and offer records decide the final eligible spend and rewards.
12. For overseas purchases, choose the merchant’s local currency rather than HKD to avoid DCC. Check your issuer’s current cross-border fee schedule. Quota warnings appear at 80%; 100% is marked exhausted.

The public reference is dated **2026-12-13**. Promotions show their known expiry dates. The A. Point renewed cross-border period/cap are user-provided: tracker period assumption 2026-12-01 to 2027-02-28 (start inferred from the previous period), cap 600,000 bonus points, or about HK$33,333 spend. Standard Chartered’s linked terms still show the prior period ending 2026-11-30, so check issuer terms when updated. The +FUN Dollars education promotion on the Hang Seng CUHK Credit Card is supplied reference data; its 2027 renewal is unannounced.

### Wallet imports, duplicate review, and matching

1. Prepare a wallet CSV with `date`, `amount`, and `currency` columns. Include `source` (the wallet/aggregator name) and `merchant` (the final shop) in separate columns when available. Include `wallet_account` if you have more than one wallet.
2. In **Daily Journal**, click **Import wallet CSV** and choose the file.
3. If two rows share date, amount, and currency, open **Imported rows skipped for review** below the journal. The row shows its source, merchant, and the existing row it may duplicate.
4. Compare the shop and source. If it is the same purchase, click **Confirm duplicate / dismiss**.
5. If it is a different purchase—even the same amount on the same day—click **Restore as separate record**. Do not dismiss it as a duplicate.
6. AlipayHK*/WeChat Pay rows can auto-match an existing wallet entry only when date, amount, currency, wallet account, and merchant are compatible and there is exactly one candidate. Check the matched status after import.
7. If there are multiple candidates or the shop names differ, the app leaves the rows unmatched. In **Daily Journal**, click **Match** for the wallet record, compare the listed source and merchant, choose the correct statement line, and enter a reason.
8. Treat `KPAY*` / `KPayHKG*` as direct credit-card spending, not an e-wallet. The app keeps the merchant after `*` as the merchant/category; do not create a second wallet copy.
9. Treat `OCL*OCTOPUS` as a transfer from the credit card to the Octopus wallet, not an expense. If the app cannot identify exactly one card and one Octopus wallet account, open the review list. If the row shows a matching existing transfer, click **Link to existing transfer** and choose the correct transfer; otherwise click **Create transfer** and choose both accounts. For a repeat-imported top-up, choose **Confirm duplicate / dismiss** if it is the same top-up, or **Create transfer** if it is another top-up. The statement line is not counted as spending.
10. Only AlipayHK*, WeChat Pay, PAYME, and OCL*OCTOPUS top-ups are wallet-related. Do not mark KPAY rows as wallet records.

### Google Sheets setup

The detailed standalone guide is [`SETUP_GOOGLE_SHEETS.md`](SETUP_GOOGLE_SHEETS.md). The following numbered steps cover first-time setup and the overwrite safeguards.

#### First-time setup

1. Open [Google Sheets](https://sheets.google.com) in your browser.
2. Sign in to your own Google account.
3. Click **Blank** to create a spreadsheet.
4. In the spreadsheet menu, click **Extensions**.
5. Click **Apps Script**.
6. In the Apps Script editor, select **Code.gs**.
7. Click in the code editor and press Ctrl+A (Command+A on Mac) to select its contents.
8. Open this repository's [`Code.gs`](Code.gs) file.
9. Copy the entire file.
10. Return to the Apps Script editor and paste the code into **Code.gs**.
11. Replace `REPLACE_WITH_YOUR_OWN_RANDOM_KEY_AT_LEAST_32_CHARACTERS` with a private random key of at least 32 letters and numbers.
12. Store the private key somewhere only you can access.
13. Click **Save project** in Apps Script.
14. Select `setupFinanceManager` from the function menu.
15. Click **Run**.
16. On Google's permission screen, choose the account that owns the spreadsheet.
17. Click **Allow** so the script can create and update tabs in your spreadsheet.
18. Return to the spreadsheet.
19. Confirm that these tabs exist: `accounts`, `journal`, `transfers`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, `archives`, `sourceChecks`, `changeLog`, and `cardGuide`.
20. Return to Apps Script and click **Deploy**.
21. Click **New deployment**.
22. Click the gear icon beside **Select type**.
23. Select **Web app**.
24. Under **Execute as**, select **Me**.
25. Under **Who has access**, select **Anyone**.
26. Click **Deploy**.
27. If Google asks for authorization, click **Authorize access**.
28. Choose your Google account.
29. Click **Allow**.
30. On the deployment-complete screen, click **Copy** to copy the Web app URL.
31. Add `?fmkey=` to the end of the URL.
32. Paste your private key after `?fmkey=`. Keep the complete URL private.
33. Open Ledgerly.
34. Click the gear icon to open **Settings / Sync**.
35. Paste the complete URL into **Apps Script Web App URL**.
36. Click **Sync now** to open the read-only preview.
37. Review each app-managed tab and compare the current Sheet row count with the number of rows to be written.
38. Click **Export backup**.
39. Save the downloaded JSON backup in a safe place.
40. Confirm that the screen says **Backup exported**.
41. Click **Continue to final confirmation**.
42. Review the tab names and row counts again.
43. Only if you intend to replace those tabs, click **I exported the backup — overwrite these tabs and sync now**.
44. Confirm that the status line shows completion, the last sync time, and the number of records synced.

#### Monthly source completeness and close

1. Open **Income / Expense**.
2. Choose the month in **Monthly close source checklist**.
3. Review every expected account or statement and its status: **Imported**, **Missing**, or **Excluded**.
4. If a statement is available, click **Import statement CSV** on its row and select that month's CSV file.
5. Confirm that the CSV has at least `date`, `amount`, and `currency` columns and that valid entries belong to the selected month.
6. If an account truly has no statement for that month, click **Exclude account this month**.
7. Enter a reason. The reason cannot be blank and appears in the checklist.
8. Confirm that every source is Imported or Excluded. Resolve all unreconciled entries and every pending wallet/import collision-review row for the selected month.
9. If any source is Missing, resolve it first. The app disables the close action and lists missing sources.
10. Click **Export full workspace backup** and save the JSON file.
11. Click **Close and archive month**. The archive retains a snapshot of the source statuses.

#### Preview and backup before every sync

1. In **Settings / Sync**, check that the URL belongs to your own spreadsheet.
2. Click **Sync now** to get a read-only preview. The Sheet has not yet been changed.
3. Review the current and planned row counts for every app-managed tab.
4. Click **Export backup** and save the JSON file containing the browser workspace and existing Sheet data.
5. Click **Continue to final confirmation**.
6. Review the tab names and row counts again.
7. To stop, click **Cancel — do not sync**. No sync will occur.
8. Only after exporting the backup and reviewing the overwrite, click **I exported the backup — overwrite these tabs and sync now**.
9. If the Sheet changed after preview, the app rejects the stale preview. Start again and review the updated counts.
10. If a tab write fails, Apps Script tries to restore the original contents of all managed tabs and reports whether that worked. Local data remains. Fix the problem and preview again.

#### Transfers, currency, change history, and restore

1. In **Accounts**, add the source and destination accounts and select each account's currency.
2. Open **Transfers** and click **Add transfer**.
3. Select **Internal transfer** or **Credit card repayment**.
4. Choose the from and to accounts and enter both amounts. For a credit-card repayment, the destination must be a Credit card account.
5. For different currencies, enter the exchange rate and conversion date. The single linked transfer record keeps both amounts and currencies.
6. Confirm that transfers and repayments do not count as income, expense, or cash flow and are excluded from income/expense CSV exports.
7. In **Settings / Sync**, choose a currency from **Base currency for totals**, then click **Save base currency**. New account, journal, recurring, insurance, and valuation forms default to this currency. Quick-entry and income/expense forms default the date to today.
8. For a journal entry in a different currency, enter its rate to the base currency. Missing rates are flagged; the app does not silently convert them.
9. After import, use **Change category** or **Change status** and provide a reason. Matching and pairing also require a reason. Use **History** to review the old value, new value, reason, and time.
10. Use **Revert to previous value** with a reason to undo a field change or linked match. A stale revert action is disabled if the record has changed again.
11. Before month-end close or sync, export a full workspace JSON snapshot. It covers accounts, journal, transfers, statements and lines, recurring items, insurance, tax, valuations, points, archives, source checks, change history, and settings.
12. To restore, open **Settings / Sync**, choose a JSON file under **Restore from snapshot**, and confirm. Restore replaces this browser's local workspace but does not change Google Sheets.
13. Snapshots contain workspace records and display preferences, but omit the private Google Sheets sync URL and key. Restoring a snapshot leaves the current sync connection unchanged.

#### Troubleshooting

- **Wrong URL:** Copy the deployed URL again. It must end in `/exec`, include `?fmkey=` and your private key, and must not be the `/dev` test URL.
- **Access is not Anyone:** In Apps Script, click **Deploy > Manage deployments** and check **Web app**, **Anyone**, and **Me**.
- **A Sheet tab was renamed:** Restore the exact tab names listed in step 19, including capitalization.
- **Old Apps Script code still runs:** Update `Code.gs`, run `setupFinanceManager()` again, then click **Deploy > Manage deployments > Edit > New version > Deploy**.
- **A key was exposed:** Replace it in `Code.gs` and deploy a new version. Disconnecting in Ledgerly does not invalidate an exposed key.
- **Sync fails:** Local data remains. Do not clear browser data. Fix the URL or tab names and run the preview again.

### Use an AI assistant to process statements

1. Import [`SKILL.md`](SKILL.md) into the assistant's Skills or custom-instructions area, or upload the file.
2. Tell the assistant the statement month, the non-identifying account label, and the task you want done, such as extraction, reconciliation, or categorization.
3. Upload only the relevant bank/card statement, wallet export, and daily-record file. For matching, the useful fields are date, amount, currency, channel/account, and wallet account; include the original description and source/merchant when available.
4. Ask the assistant to list the statement transactions with the source file/page, original description, date, amount, currency, and proposed type/category. Tell it to keep balances, subtotals, and statement summaries separate from transactions.
5. Ask it to identify missing pages or fields, unreadable rows, uncertain debit/credit direction, and differences between extracted transaction totals and the statement summary. It should flag these rather than guess.
6. Ask it to compare rows with your wallet and daily records, show each proposed match and possible duplicate, and leave multiple candidates or different merchants for your judgment.
7. Review the proposed rows, classifications, matches, and currency-separated totals. Correct or approve the uncertain items before asking the assistant to import or change records.
8. Ask for counts of source rows, matched and unmatched rows, possible duplicates, unresolved rows, and any missing statement sources. Keep unresolved items visible; do not close the month until the app's close checks pass. Pending wallet/import collision-review rows for the selected month block close until each is resolved.
9. Before importing, syncing, or closing, keep the original statements private and export a complete workspace backup when the app asks. Never provide bank passwords or one-time codes, or commit private statements, analysis, or exports to this repository.

### Data and technical notes

The Apps Script creates these tabs: `accounts`, `journal`, `transfers`, `statements`, `statementLines`, `recurring`, `policies`, `tax`, `valuations`, `points`, `archives`, `sourceChecks`, `changeLog`, and `cardGuide`. The `record_json` column preserves each complete app record. Apps Script checks all serialized records and fields before writing; records above 45,000 characters are rejected before any Sheet tab is changed because Google Sheets limits a cell to 50,000 characters. The app is the source for each sync: it replaces rows in app-managed tabs with a full browser snapshot and does not merge Sheet edits back into the app. The script runs against the user's own spreadsheet under the user's own account; this repository contains no user Sheet URL or private key.

Local-storage safety: if the saved browser workspace cannot be read as an object holding the expected collections, the app keeps the original text in `localStorage` under `ledgerly.finance.v1.corrupt-<timestamp>`, shows a recovery screen, and blocks every save (so the unreadable copy is never overwritten) until you export the raw data, import a valid workspace backup, or confirm starting fresh. If a save fails because browser storage is full or blocked, a bilingual banner appears, nothing claims to have been saved, and a record dialog stays open with your entries while the unfinished row is rolled back.

Apps Script Content Service responses can redirect to a one-time `script.googleusercontent.com` URL, and documented JSONP is intended for read-only, non-sensitive output. This project uses an Apps Script HTML Service bridge for data transfer instead of placing financial records in a URL or relying on a direct cross-origin JSON response. See Google's [Content Service guide](https://developers.google.com/apps-script/guides/content), [Web Apps guide](https://developers.google.com/apps-script/guides/web), and [HTML Service guide](https://developers.google.com/apps-script/guides/html).

---

## 繁體中文

Ledgerly 是一個可重用的個人理財工作區，初始資料為空白。它在瀏覽器中運作，將資料保存在該瀏覽器，並可把完整工作區快照複製到使用者自己的 Google 試算表。本 repository 只包含應用程式結構和操作說明；切勿加入個人財務紀錄、私人部署網址、存取金鑰或匯出備份。

**地區背景：** 作者以香港的金融產品、用語及常見做法作為 Ledgerly 的設計背景。在其他地方使用前，請按當地情況本地化並核實適用的金融產品、幣別、付款渠道、日期、稅務規則、用語及法律或監管要求。未經檢視及替換前，不要在香港以外直接依賴香港信用卡指南的資料。

### 功能

- **總覽及帳戶：** 以非識別性名稱、類型、幣別及總額管理存款、信用卡、按揭、保險、投資、退休帳戶及電子錢包。不需要帳戶或信用卡號碼。
- **已確認及估算餘額：** 為每個帳戶記下最近一次已確認的餘額及日期。程式會另外根據該日之後已連結的記帳及轉帳，估算指定日期的餘額。信用卡及按揭以正數表示欠款：消費會增加欠款，退款及還款會減少欠款。錢包消費會減少錢包餘額。幣別不符的項目不會計算；月結單明細只作證據，不會當成另一筆交易。
- **每日記帳：** 使用快速記帳開啟精簡表單，預設今天日期及最近使用的偏好；選填欄位不會阻礙操作。月結單配對使用日期、金額、渠道及幣別，只會自動配對唯一的一對一候選；模糊候選會保留人工檢查，手動配對時須選擇明細，不會因此新增第二筆交易。已配對記帳也不能重複連結。
- **收入及支出：** 按類別和幣別查看總額，不會把不同幣別直接相加。
- **電子錢包匯入及配對：** 日期、金額及幣別相同的碰撞不會靜默略過；檢查清單會顯示來源、商戶及可能的原有紀錄，讓使用者逐筆確認或還原。來源／聚合平台和實際商戶分開保存。AlipayHK 及 WeChat Pay 只有在日期、金額、幣別、錢包帳戶及商戶相容，且只有一個候選時才會自動配對；商戶不同或候選模糊時交由人工判斷。KPAY/KPayHKG* 是支付閘道，星號後為直接信用卡消費商戶；OCL*OCTOPUS 增值則是信用卡至八達通的轉帳，不是支出。
- **週期支出：** 按需要產生到期記錄。與預期金額相差 10% 或以下時，可自動記錄為待對帳；相差超過 10% 時必須明確確認。預期金額為 0 時，不論實際金額為何都必須明確覆核確認；非零預期金額的差異在 10% 內才可自動記錄。系統會阻止提早產生或重複產生同一期記錄。
- **保險及估值：** 記錄續保及保費提醒，以及不含地址的估值歷史。「銀行提供」代表使用者從其他地方取得後自行記錄的估值；並非即時連接銀行。
- **稅務、月結單及積分：** 追蹤課稅期間、月結單日期及信用卡積分到期日。
- **信用卡消費指南：** 以 14 張香港信用卡的公開產品資料比較類別回贈、優惠上限、到期日、DCC／CBF 提示及估算額度。渣打 A. Point 經 AlipayHK 跨境優惠設有 600,000 額外積分計數器；推廣結束日 2027-02-28 由用戶提供，開始日 2026-12-01 按舊優惠翌日推算。官方網頁確認 18X／20X 及跨境付款方式，但連結的詳細條款仍顯示舊優惠於 2026-11-30 屆滿，故續期日期／上限明確標示為用戶提供，等待官方更新。持卡選擇、帳戶連結及 Visa Signature 自選類別預設留空；恒生中大教育優惠標明為用戶提供、未經核實。
- **月結：** 檢查每個預期帳戶／月結單是否「已匯入」、「缺少」或「已排除」。排除必須填寫原因。缺少來源、未建立月結單連結、待處理的匯入覆核列、分類未完成或缺少本位幣匯率都會阻止封存；沒有記帳交易時不建立空封存。CSV 會包含來源與月結單明細，以及摘要換算所用的匯率和本位幣金額。
- **Google 試算表複製：** 先預覽由應用程式管理的分頁及列數、匯出備份，再明確確認覆寫。離線時仍可使用；同步失敗時會嘗試還原所有原有分頁；若還原也失敗，畫面會明確提示。同步失敗不會清除本機資料。
- **無障礙設計：** 大字模式、較高文字對比、較大的觸控範圍、清晰鍵盤焦點、跳至主要內容連結，以及不需左右捲動的手機版導覽。
- **語言：** 應用程式介面支援英文及繁體中文。

**公開示範提醒：** GitHub Pages 只供空白示範使用。請勿輸入真實財務資料或貼上含 `?fmkey=` 的私人同步網址。同一瀏覽器設定檔中，同一來源的頁面可能共用本機儲存資料。

### 開始使用

1. 使用新版瀏覽器開啟 `index.html`，不需要建置步驟。
2. 確認工作區為空白，只加入自己的資料。
3. 在「設定／同步」選擇總額本位幣。新紀錄表單會預設使用本位幣；快速記帳及收入／支出表單會預設今天日期。
4. 使用「快速記帳」輸入每日資料。任何時候都可以按「取消」或右上角 X 關閉對話框；關閉時不會觸發必填欄位驗證錯誤。
5. 請使用自己控制的瀏覽器及使用者設定檔。瀏覽器 `localStorage` 未加密。

### 已確認餘額及月結單核對

1. 開啟「**帳戶**」，按「**新增帳戶**」。
2. 輸入不含個人識別資料的帳戶名稱、類型、幣別、最近確認餘額，以及月結單所示日期或你檢查餘額的日期。
3. 儲存帳戶。「**已確認餘額**」及日期會與「**估算餘額**」及「**估算截至**」日期分開顯示。
4. 新增或匯入記帳時，在「**計入餘額的帳戶（選填）**」選擇帳戶。不確定是哪個帳戶時可留空；該筆記帳便不會影響帳戶估算。
5. 存款或錢包的支出會減少估算，收入會增加估算。信用卡或按揭的支出會增加欠款，收入／退款及還款會減少欠款。
6. 內部轉帳或信用卡還款只需在「**轉帳**」記錄一次。程式會以同一筆已連結紀錄更新相關帳戶估算，不會當作收入或支出。
7. 收到月結單後，匯入交易明細作為對帳證據。程式會按日期、金額、幣別、渠道及已知帳戶／錢包資料，配對唯一而相符的紀錄；有多個可能時會留待檢查。
8. 如你已用對話、收據或每日筆記記下某筆交易，不要再新增一筆。先比較日期、金額、幣別、渠道及帳戶。如可能是重複項目，請取消新增，再把月結單明細配對至原有記帳。
9. CSV 可使用 `closing_balance`（或 `statement_balance`／`ending_balance`）、`balance_date`（或 `statement_date`／`as_of_date`）及已識別帳戶。程式會檢查幣別，並將月結單結餘與估算比較，再儲存為新的已確認基準。重複出現的結餘只會在金額、日期、幣別及帳戶均相同時接受。
10. 檢查畫面顯示的差額。補記漏掉的交易，或檢查手續費、利息、退款及入帳時間差異。程式會列出差額供你處理，不會靜靜改動交易紀錄。
11. 填寫檢查原因，才可標記差額已檢查。確認新餘額後，之後的估算會由新餘額及日期開始。
12. 如檔案內的結餘、日期、帳戶或幣別互有衝突，或月結單日期早於目前已確認餘額日期，程式不會取代確認基準。請先檢查月結單，再視乎情況到「帳戶」輸入已確認數字。

### 信用卡消費指南

1. 開啟「**更多**」，選擇「**信用卡消費指南**」。
2. 只勾選你實際持有的卡。所有信用卡預設均未選取。
3. 在「**帳戶**」新增信用卡帳戶，使用不含個人資料的標籤，不要輸入卡號。
4. 回到指南，將每張已持有的卡連結至相應的本機信用卡帳戶。
5. 在「**每日記帳**」把信用卡消費記為「**支出**」，並在「**選填資料**」選擇信用卡帳戶。知道商戶及類別時，請一併填寫。
6. 在「**優惠額度追蹤**」選擇月份，可查看歷史月、季度、年度、半年或7月至翌年6月計算期。程式只會計算連結至該信用卡帳戶的記帳項目。
7. HSBC Red 指定商戶額度會比對「**商戶**」欄位，英文字母大小寫不影響比對。
8. 只有在發卡機構登記生效後，才選擇自己的 HSBC Visa Signature 5X 類別。預設留空。
9. 展開信用卡的「**查看／修改信用卡資料**」，即可修改本機保存的條款參考資料。修改只保存在此瀏覽器；如你選擇同步，只會同步至自己的試算表。
10. 在「**快速回贈計算器**」選擇類別、信用卡、消費月份及金額，並查看上限內及超額部分。未能確認的回贈率會標示為未知。
11. 所有額度均為估算。最終合資格消費及獎賞以發卡機構紀錄為準。
12. 海外消費請選擇商戶當地貨幣，不要選港元，以避免動態貨幣兌換（DCC）。請查看信用卡最新的跨境費用。額度使用達八成會提醒，達上限會顯示已用完。

公開參考資料日期為 **2026-12-13**。A. Point 續期追蹤器採用用戶提供的結束日 2027-02-28；開始日 2026-12-01 按舊優惠翌日推算。上限為 600,000 額外積分，約相當於 HK$33,333 消費。渣打官方網頁確認 18X／20X 及跨境付款方式，但連結的詳細條款仍顯示舊優惠於 2026-11-30 屆滿，因此續期日期及上限仍標示為用戶提供，請待官方更新後核對。其他未公布續期條款會標示為待公布或未核實。恒生香港中文大學信用卡 +FUN Dollars 教育優惠屬用戶提供的參考資料；2027年續期未公布。


### 電子錢包匯入、重複檢查及配對

1. 準備錢包 CSV，至少要有 `date`、`amount` 及 `currency` 欄。資料齊全時，請把 `source`（錢包／聚合平台）和 `merchant`（實際商戶）分開放在兩欄；如有多個錢包，請加入 `wallet_account` 欄。
2. 在「每日記帳」按「匯入電子錢包 CSV」，再選擇 CSV 檔案。
3. 如有日期、金額及幣別相同的紀錄，請查看記帳表格下方的「匯入後略過、待檢查的紀錄」。清單會顯示來源、商戶及可能重複的原有紀錄。
4. 比較商戶及來源。如確定是同一筆消費，按「確認為重複／移除清單」。
5. 如是另一筆消費，即使日期和金額一樣，也要按「還原為另一筆紀錄」，不要當成重複項目移除。
6. AlipayHK*／WeChat Pay 明細只有在日期、金額、幣別、錢包帳戶及商戶相符，而且只有一個候選時，才會自動配對。匯入後請查看對帳狀態。
7. 如有多個候選或商戶名稱不同，應用程式會保留未配對狀態。在「每日記帳」按該筆錢包紀錄的「配對」，比較清單中的來源及商戶，選擇正確的月結單明細並輸入原因。
8. `KPAY*`／`KPayHKG*` 是直接信用卡消費，不是電子錢包。程式會保留星號後的商戶名稱作為商戶／分類；不要再新增一筆錢包紀錄。
9. `OCL*OCTOPUS` 是信用卡轉帳至八達通錢包，不是支出。如程式無法唯一識別一個信用卡帳戶和一個八達通錢包，請查看檢查清單。如清單顯示現有轉帳，按「連結至現有轉帳」並選擇正確的一筆；否則按「建立轉帳」並選擇兩個帳戶。重複匯入的增值紀錄，如確認是同一筆，按「確認為重複／移除清單」；如是另一筆增值，按「建立轉帳」。月結單明細不會計作支出。
10. 只有 AlipayHK*、WeChat Pay、PAYME 及 OCL*OCTOPUS 增值屬於錢包相關項目。不要把 KPAY 項目當成錢包紀錄。

### Google 試算表設定

完整獨立指南見 [`SETUP_GOOGLE_SHEETS.md`](SETUP_GOOGLE_SHEETS.md)。以下列出首次設定及覆寫保護的完整步驟。

#### 首次設定

1. 在瀏覽器開啟 [Google 試算表](https://sheets.google.com)。
2. 登入自己的 Google 帳戶。
3. 按「空白」建立試算表。
4. 在試算表上方選單按「擴充功能」。
5. 按「Apps Script」。
6. 在 Apps Script 編輯器選取「Code.gs」。
7. 在程式碼編輯區按一下，再按 Ctrl+A（Mac 按 Command+A）選取全部內容。
8. 開啟本 repository 的 [`Code.gs`](Code.gs) 檔案。
9. 複製整份檔案內容。
10. 返回 Apps Script 編輯器，將程式碼貼到「Code.gs」。
11. 將 `REPLACE_WITH_YOUR_OWN_RANDOM_KEY_AT_LEAST_32_CHARACTERS` 改成只有自己知道、至少 32 個英文字母及數字的隨機金鑰。
12. 將私人金鑰保存在只有自己能存取的位置。
13. 在 Apps Script 按「儲存專案」。
14. 在函式選單選取 `setupFinanceManager`。
15. 按「執行」。
16. 在 Google 權限畫面選擇擁有試算表的帳戶。
17. 按「允許」，讓程式在自己的試算表建立及更新分頁。
18. 返回試算表。
19. 確認以下分頁均已建立：`accounts`、`journal`、`transfers`、`statements`、`statementLines`、`recurring`、`policies`、`tax`、`valuations`、`points`、`archives`、`sourceChecks`、`changeLog` 及 `cardGuide`。
20. 返回 Apps Script，按「部署」。
21. 按「新增部署作業」。
22. 按「選取類型」旁的齒輪圖示。
23. 選擇「網頁應用程式」。
24. 在「以誰的身分執行」選擇「我」。
25. 在「誰可以存取」選擇「任何人」。
26. 按「部署」。
27. 如 Google 要求授權，按「授權存取」。
28. 選擇自己的 Google 帳戶。
29. 按「允許」。
30. 在部署完成畫面按「複製」複製網頁應用程式網址。
31. 在網址最後加上 `?fmkey=`。
32. 在 `?fmkey=` 後貼上私人金鑰。完整網址必須保密。
33. 開啟 Ledgerly。
34. 按齒輪圖示進入「設定／同步」。
35. 將完整網址貼到「Apps Script 網頁應用程式網址」欄。
36. 按「立即同步」開啟唯讀預覽。
37. 查看每個應用程式管理分頁的試算表現有列數和即將寫入列數。
38. 按「匯出備份」。
39. 將下載的 JSON 備份檔保存在安全位置。
40. 確認畫面顯示「備份已匯出」。
41. 按「繼續至最後確認」。
42. 再次檢查分頁名稱及列數。
43. 只有確定要取代這些分頁時，才按「我已匯出備份 — 覆寫這些分頁並立即同步」。
44. 確認狀態列顯示同步完成、最後同步時間及同步筆數。

#### 月結來源完整性及封存

1. 開啟「收入／支出」。
2. 在「月結來源清單」選擇月份。
3. 查看每個預期帳戶或月結單的狀態：「已匯入」、「缺少」或「已排除」。
4. 如有月結單，在該列按「匯入月結單 CSV」，然後選擇該月份的 CSV 檔案。
5. 確認 CSV 至少包含 `date`、`amount` 及 `currency` 欄位，而且有效資料都屬於所選月份。
6. 如該帳戶當月確實沒有月結單，按「本月排除帳戶」。
7. 輸入排除原因。原因不可留空，而且會顯示在清單中。
8. 確認每個來源都已匯入或已排除，並完成所有未對帳項目。
9. 如仍有來源顯示「缺少」，先處理該來源。應用程式會停用封存操作並列出缺少來源。
10. 按「匯出完整工作區備份」，並保存 JSON 檔。
11. 按「封存本月」。封存資料會保留來源狀態快照。

#### 每次同步前預覽及備份

1. 在「設定／同步」確認網址屬於自己的試算表。
2. 按「立即同步」取得唯讀預覽。此時試算表尚未更改。
3. 查看每個應用程式管理分頁的現有列數及預計寫入列數。
4. 按「匯出備份」，保存包含本機工作區及現有試算表資料的 JSON 檔。
5. 按「繼續至最後確認」。
6. 再次檢查列出的分頁名稱及列數。
7. 如要取消，按「取消 — 不要同步」，便不會執行同步。
8. 只有在已匯出備份並檢查覆寫內容後，才按「我已匯出備份 — 覆寫這些分頁並立即同步」。
9. 如預覽後試算表有變更，應用程式會拒絕過期預覽。請重新開始，並檢查最新列數。
10. 如分頁寫入失敗，Apps Script 會嘗試還原所有管理分頁的原有內容，並回報結果。本機資料仍會保留。修正問題後再重新預覽。

#### 轉帳、幣別、變更歷史及還原

1. 在「帳戶」新增轉出及轉入帳戶，並選擇每個帳戶的幣別。
2. 開啟「轉帳」，按「新增轉帳」。
3. 選擇「內部轉帳」或「信用卡還款」。
4. 選擇轉出及轉入帳戶，並輸入兩邊金額。信用卡還款的轉入帳戶必須是信用卡帳戶。
5. 如幣別不同，輸入匯率及兌換日期。單一連結轉帳紀錄會保留兩邊金額及幣別。
6. 確認轉帳及還款不會計入收入、支出或現金流，也不會列入收入／支出 CSV 匯出。
7. 在「設定／同步」的「總額本位幣」選單選擇幣別，再按「儲存本位幣」。新增帳戶、記帳、週期支出、保險及估值表單會預設本位幣；快速記帳及收入／支出表單會預設今天日期。
8. 記錄不同幣別的記帳時，輸入兌成本位幣的匯率。缺少匯率的紀錄會標示提醒，不會默默換算。
9. 匯入後使用「更改分類」或「更改狀態」並填寫原因。配對及連結也需要原因。按「歷史紀錄」查看原值、新值、原因及時間。
10. 按「還原至先前值」並輸入原因，可還原欄位變更或整組連結配對。如紀錄其後再有變更，舊的還原操作會停用。
11. 月結或同步前，匯出完整工作區 JSON 快照。內容包括帳戶、記帳、轉帳、月結單及明細、週期項目、保險、稅務、估值、積分、封存、來源檢查、變更歷史及設定。
12. 要還原時，開啟「設定／同步」，在「從快照還原」選擇 JSON 檔並確認。還原會取代此瀏覽器的本機工作區，但不會更改 Google 試算表。
13. 備份包含工作區紀錄及顯示偏好，但不包含私人 Google 試算表同步網址或金鑰。還原備份會保留此瀏覽器目前的同步連線。

#### 常見問題

- **網址貼錯：**重新複製已部署網址。網址必須以 `/exec` 結尾，並包含 `?fmkey=` 及私人金鑰；不可使用 `/dev` 測試網址。
- **存取權不是「任何人」：**在 Apps Script 按「部署 > 管理部署作業」，檢查類型為「網頁應用程式」、存取權為「任何人」，執行身分為「我」。
- **試算表分頁被改名：**將名稱改回首次設定第 19 步列出的精確名稱，大小寫也要一致。
- **Apps Script 仍在執行舊程式碼：**更新 `Code.gs`，重新執行 `setupFinanceManager()`，再按「部署 > 管理部署作業 > 編輯 > 新版本 > 部署」。
- **金鑰外洩：**在 `Code.gs` 更換金鑰並部署新版本。在 Ledgerly 按解除連線並不會令已外洩的金鑰失效。
- **同步失敗：**本機資料仍會保留。不要清除瀏覽器資料；修正網址或分頁名稱後重新預覽。

### 使用 AI 助理處理月結單

1. 將 [`SKILL.md`](SKILL.md) 匯入 AI 助理的 Skills／自訂指示區，或直接上傳檔案。
2. 告訴助理月結單月份、非識別性帳戶名稱，以及你要它做的工作，例如整理明細、對帳或分類。
3. 只上傳相關銀行／信用卡月結單、電子錢包匯出檔及每日記帳檔。配對通常需要日期、金額、幣別、渠道／帳戶及錢包帳戶；如有，亦提供原始描述、來源和商戶。
4. 請助理逐筆列出月結單交易，並附上來源檔案／頁碼、原始描述、日期、金額、幣別和建議類型／分類。提醒它把餘額、小計和月結單摘要與交易明細分開。
5. 請助理指出缺頁、缺少欄位、看不清的紀錄、無法確定的收支方向，以及交易總額與月結單摘要的差異；這些情況要標示待檢查，不要猜測。
6. 請助理比對電子錢包及每日記帳紀錄，逐筆列出建議配對和可能重複項目；多個候選或商戶不同時，保留給你判斷。
7. 檢查助理建議的明細、分類、配對及按幣別分開的總額。確認或更正不確定項目後，才要求助理匯入或更改紀錄。
8. 要求助理回報來源列數、已配對及未配對筆數、可能重複、未解決項目和缺少的月結單來源。未解決項目要繼續保留；通過應用程式的月結檢查後才封存。
9. 匯入、同步或封存前，保留原始月結單，並在應用程式要求時匯出完整工作區備份。切勿提供銀行密碼或一次性驗證碼，也不要把私人月結單、分析或匯出檔提交到此 repository。

### 資料及技術說明

Apps Script 會建立以下分頁：`accounts`、`journal`、`transfers`、`statements`、`statementLines`、`recurring`、`policies`、`tax`、`valuations`、`points`、`archives`、`sourceChecks`、`changeLog` 及 `cardGuide`。`record_json` 欄會保留每筆完整應用程式紀錄。Apps Script 會在寫入前檢查所有序列化紀錄及欄位；超過 45,000 字元的紀錄會在更改任何試算表分頁前被拒絕，因為 Google 試算表單格上限為 50,000 字元。每次同步都以瀏覽器快照取代應用程式管理分頁的列；試算表中的編輯不會合併回應用程式。Apps Script 會以使用者自己的帳戶操作其試算表；本 repository 不會保存使用者的試算表網址或私人金鑰。

本機儲存保護：如已儲存的瀏覽器工作區無法讀取為含預期集合的物件，程式會把原始文字保留在 `localStorage` 的 `ledgerly.finance.v1.corrupt-<時間戳>`，顯示修復畫面並阻止所有寫入（不會覆寫無法讀取的副本），直至你匯出原始資料、匯入有效的工作區備份或確認重新開始。如因瀏覽器儲存空間已滿或被封鎖而寫入失敗，畫面會顯示中英雙語提示，不會聲稱已儲存，紀錄對話框會保持開啟並保留你輸入的內容，同時撤回未完成的紀錄。

Apps Script Content Service 的回應可能重新導向至一次性 `script.googleusercontent.com` 網址；官方文件所述 JSONP 適用於唯讀且非敏感的輸出。本專案使用 Apps Script HTML Service bridge 傳輸資料，不會把財務紀錄放在網址中，也不依賴直接跨來源 JSON 回應。Google 官方說明：[Content Service](https://developers.google.com/apps-script/guides/content)、[Web Apps](https://developers.google.com/apps-script/guides/web) 及 [HTML Service](https://developers.google.com/apps-script/guides/html)。
