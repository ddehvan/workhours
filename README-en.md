# Work Hours — Web version (for iPhone)

A personal payroll app: clock in/out, **week**, **two-week**, **month** and **date-range** reports (date range defaults to the current month) with itemized daily detail, sales, commission and monthly deductions. For you only, on your own phone; no account, and no data is sent to any server. The app is in **Persian and English**; switch language with the buttons at the top and your choice is remembered.

## What it has

- A big **Clock In / Clock Out** button with a live shift timer and today's total
- **Manual time entry and fixes**: if you forgot to clock in or out, add it in the "Manual time entry" card; every report row also has **Edit** and **Delete** buttons. Night shifts (out after midnight) are handled correctly
- Week (starting Monday), two-week and month reports with previous/next period buttons, plus a **date-range** report with from/to date pickers; total hours and itemized detail per day. Month and date-range reports show sales, commission, deductions and net for that range
- **Hourly rate** in Settings; each day's amount and each report's total amount (hours × rate) are shown
- **Add Sale** is on the main page, always accessible: for each sale you enter the invoice number, date, **sale amount**, **delivery**, and the **"Cash sale, no tax charged"** tick; sales can be edited or deleted. **Invoice total = sale amount + delivery**. Cash sales have no tax charged: with the cash tick tax is zero and commission is on the full sale amount excluding delivery; without the tick it is a card sale and the amount is tax included
- **Commission**: the percent is in Settings, and you choose what it is calculated on: amount before tax excluding delivery (default) or full invoice total including tax and delivery. The tax rate is also in Settings, defaulting to Ontario HST 13%; for card sales tax is extracted from the tax-included amount, for cash sales tax is zero
- Sales totals are shown: total invoiced, total tax, total delivery and total commission
- **Monthly deductions** you enter yourself: a free title (e.g. "Sofa installments") and amount, with a **repeat every month** option. A recurring deduction appears automatically from the month you created it onward; deleting it removes it from all months
- Month and date-range summary: base amount (hours × rate) + commission − total deductions = **net amount**. Week and two-week reports show the hours amount only
- Excel (CSV) export of the chosen report, in the selected app language; month and date-range exports include the itemized sales (invoice number, sale type, sale amount, tax, delivery, invoice total, commission), deductions and net amount
- No breaks, leave or overtime

## Backup — important

- The **Backup** card is near the top of the app and offers two ways: **Choose backup location** opens the phone's own picker so you choose the folder yourself (**Save to Files** on iPhone, **Files** and any folder such as **DCIM** on Android, a save dialog on desktop); **Direct backup download** puts the file in Downloads. If saving fails, the real browser error is shown in the card and no false success is recorded. **Restore backup** lets you pick that file from any folder and replaces current data; picking the wrong file shows a message and replaces nothing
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
