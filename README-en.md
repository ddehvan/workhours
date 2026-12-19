# Work Hours — Web version (for iPhone)

Version 4.5
- **New in 4.5:** 14 languages: English, French, Turkish, Persian, Azerbaijani, Spanish, Russian, Arabic, Punjabi, Hindi, Chinese, Italian, Tagalog, Ukrainian; Settings dropdowns are stylish too.
- **New in 4.4:** full French, Spanish, Russian, Azerbaijani and Arabic; language choice is a stylish combo beside the title.
- **New in 4.3:** clicking or focusing a date field opens the calendar automatically; the calendar button stays and manual typing still works.
- **New in 4.2:** all three language names, in the top buttons and the report/photo language combo, are written in the selected language.
- **New in 4.1:** all five date fields support manual typing with automatic dashes and calendar selection; deduction/addition month is chosen explicitly; backup and Excel/CSV messages are temporary and refer to your chosen location, and last backup also shows the filename; unsaved Settings changes warn you.
- **Email attachment fixed, Excel/CSV can be emailed too** (new in 4.0): backup by email attaches the file as .txt on Android (Chrome refuses .json in sharing; rename to .json to restore) and as the real .json on iPhone; the backup text is no longer put in the email body, and cancelling vs a browser that cannot attach are told apart with inline messages. The Report menu has the same send-by-email tick for the Excel and CSV files; Excel attaches as .xlsx.txt on Android (remove the trailing .txt) and as the real .xlsx on iPhone. The email file is temporary and cancelling creates no file.

A personal payroll app: clock in/out, **date-range**, **week**, **two-week** and **month** reports (the date-range report is first and opens by default, set to the current month) with itemized daily detail, sales, commission and monthly deductions. For you only, on your own phone; no account, and no data is sent to any server. The app is in **Persian, English and Turkish**; it starts in English the first time, switch language with the buttons at the top and your choice is remembered.

## What it has

- A **bottom menu** with five items: **Home** (the clock in/out button and today's summary only), **Add** (add a sale, manual time entry, add a deduction, add an addition), **Report** (salary breakdown, shift/sale/deduction lists with edit and delete, CSV/XLSX export), **Backup** and **Settings**

- A big **Clock In / Clock Out** button with a live shift timer and today's total
- **Photo and location on clock in/out** (new in 3.0, both on by default; turn either off in **Settings**): tapping Clock In/Out records the time immediately, then the camera opens for a photo and the phone records the location. The date, time, Clock In/Out label and the coordinates (with accuracy) are stamped in a large dark band at the bottom of the photo itself, clearly readable; if location is denied or unavailable, the stamp shows the date, time, label and "No location". If you cancel the camera or deny location, the time is still recorded and a short note is shown. In the **Report**, each shift shows its clock-in/out photos (tap a photo to view it larger, tap again to close) and its location with a **View on map** link that opens OpenStreetMap in a new tab. The browser asks permission for camera and location the first time. Photos and locations are stored only on this phone (photos in the browser's IndexedDB storage, so they do not fill the small local storage) and are never sent to any server; the map link contacts OpenStreetMap only when you tap it. The language of the text stamped onto the photo can be chosen separately in **Settings** (**Excel report and photo language**: فارسی / English / Türkçe), independent of the app language. With **Save photo to gallery** on (default; **Settings**), the stamped photo is also saved to the gallery: on Android web it downloads to Downloads where the gallery shows it; on iPhone the browser cannot write to the Photos gallery by itself, so after the photo a **Save photo to gallery** button appears, tap it and choose **Save Image**. If the in-app photos grow too large, delete a shift's photo in the **Report** with its **Delete photo** button, or see the current in-app photo count and approximate size in **Settings** and remove them all with **Delete all photos**; only the in-app copy is deleted, your times, locations and pay stay, and the copy saved in your phone gallery is not deleted.
- **Manual time entry and fixes**: if you forgot to clock in or out, add it in the "Manual time entry" card in the **Add** menu; every report row also has **Edit** and **Delete** buttons. Night shifts (out after midnight) are handled correctly
- A **date-range** report with from/to date pickers comes first and is the one shown when the app opens, then week (starting Monday), two-week and month reports with previous/next period buttons; total hours and itemized detail per day. Every report shows the salary calculation for the selected period, stacked line by line and always visible: total hours, base amount, sales total, commission, deductions, additions and net
- **Hourly rate** in Settings; each day's amount and each report's total amount (hours × rate) are shown
- **Add Sale** is in the **Add** menu: for each sale you enter the invoice number, date, **sale amount** and the **"Cash sale, no tax charged"** tick; sales can be edited or deleted. Cash sales have no tax charged: with the cash tick tax is zero and commission is on the full sale amount; without the tick it is a card sale and the amount is tax included
- **Commission**: percent in Settings, always on the amount before tax (cash: full amount; card: tax-included amount divided by 1.13 at the default 13% tax rate in Settings).
- Sales totals are shown: total invoiced, total tax and total commission
- **Monthly deductions**: add them in the **Add** menu (the form shows which month the deduction is for); the deduction list is always visible in the **Report** menu; you enter them yourself: a free title (e.g. "Sofa installments") and amount, with a **repeat every month** option. A recurring deduction appears automatically from the month you created it onward; each deduction in the list has **Edit** and **Delete**, like additions; editing changes its title, amount and monthly repeat, and deleting it removes it from all months
- **Salary calculation** in the report, always visible for whichever period is selected (date range, week, two weeks or month), one row each even when zero: total hours, base amount (hours × hourly rate), sales total, commission, total deductions, total additions and **net amount** (base + commission − deductions + additions)
- Excel export of the chosen report, in the selected app language, as **CSV** or as a real **.xlsx** file (numbers stay numbers, so you can sum them in Excel); every export includes the same salary-calculation rows (total hours, base amount, sales total, commission, deductions, additions, net) plus the itemized sales (invoice number, sale type, sale amount, tax, invoice total, commission) deductions and additions
- No breaks, leave or overtime

- **Excel and CSV save path** (new in 3.7): Excel (.xlsx) and CSV export open the same folder and file-name picker as Take backup, so you choose where the report file is saved; cancelling the picker saves nothing. Browsers without a picker, such as iPhone Safari, download the report directly to the Downloads folder, like the backup fallback. There is no extra confirm dialog before the picker.
- **Danger zone** in **Settings** (new in 3.5) has two separate buttons. **Clear all data** deletes all records (clock-in/out times, sales, deductions, additions and in-app photos) after two confirmations, and keeps your settings and language; photos saved in your phone gallery are not deleted, and taking a backup first is suggested. **Reset to default settings** resets only the settings to the first-run defaults (English app and Excel report/photo language, hourly rate and commission 0, tax 13%, week starts Monday, two-week period starts today, photo/location/save-to-gallery on, save-photo-inside-the-app off) and keeps all your records.

## Backup — important

- **Inline save messages** (new in 3.9): the saved, cancelled or failed message for Excel and CSV files appears inside the page under the export buttons, exactly like the backup message, with no separate dialog needing OK.
- **Temporary email file** (new in 3.9): the emailed backup file is temporary; on the web it exists only in memory, and in the APK it is a single temporary cache file deleted after returning from the email app or on next launch. Cancelling or not sending creates and downloads no backup file, even if you tap send and change your mind a thousand times.
- **Backup** has its own menu at the bottom of the screen. **Take backup** opens a folder and file-name picker so you choose where to save (Downloads by default); browsers without a picker, such as iPhone Safari, download directly to the Downloads folder. The backup file name carries the date, time and version, for example `workhours-backup-2026-12-18-0308-v4.0.json`. **Restore backup** shows only backup (json) files, whatever their name, and replaces current data. Locations are always in the backup and the stamped photos are included too, compressed; if the whole backup would be larger than about 8 MB, the photos are left out of that file so it does not get too large (everything else, including locations, is still saved, and the app says so). Restoring works with or without photos, and backups from older versions still restore
- **Also send by email**: tick it, enter your email, then tap **Send by email** only. **Take backup** always opens the folder and file-name picker (or downloads directly in a browser without a picker) and the email tick never changes it. The backup is sent as an attached file, never as text in the email: the share sheet opens directly so you pick your email app with the file already attached, nothing is downloaded. On Android the backup is attached with a .txt extension (Chrome's share list excludes .json); rename it to .json to restore it. On iPhone the .json file itself is attached. The email file is temporary and in memory only: cancelling or not sending creates and downloads no file, however many times you cancel. If the browser cannot attach the file, an inline message says to open the app in Chrome or Safari; the backup text is not put in the email body. Your email address is remembered on this phone
- Backup files from the previous version of the app can still be restored; an old single monthly sales amount is converted automatically into one sale record dated the 1st of that month, and legacy installment/down-payment fields are ignored
- Data is stored only in this phone's browser storage, never on a server. If you clear Safari data or change phones, records are lost, so take a backup regularly and keep the file somewhere safe

## Install on the iPhone home screen

1. Open the app link in **Safari** on the iPhone (Safari specifically, not another browser).
2. Tap **Share** (the square with an up arrow).
3. Choose **Add to Home Screen**, then **Add**.
4. The "Work Hours" icon sits on the home screen and opens like other apps. After the first open it works offline too.

This version has no weekly renewal and needs no Mac.

## Publishing on GitHub Pages

This folder is ready for GitHub Pages (relative paths, .nojekyll included):

1. Create a public GitHub repository, for example named **workhours**.
2. Put all files from this folder in the repository root: index.html, manifest.webmanifest, sw.js, the icons and .nojekyll.
3. In the repository go to **Settings**, then **Pages**; under Build and deployment choose **Deploy from a branch**, branch **main**, folder **/(root)**, and save.
4. A few minutes later the app link is ready: https://USERNAME.github.io/workhours/ (USERNAME is your GitHub username).
5. Open that link in Safari on the iPhone and use Share, then Add to Home Screen.

After the first open the app works offline and a clock-in survives closing the app. When a new version is pushed to GitHub, the app updates itself the next time it opens with internet; your data stays put.

Note: opening index.html directly on the phone (without an HTTPS link) works, but home-screen installation and offline mode will be incomplete.

- Additions (اضافات / Ekler) work like deductions: add title, amount and optional monthly repeat in the Add menu; total additions are added in the salary breakdown and exports.

Photos are only proof of clock in/out for the user, not an official document.
