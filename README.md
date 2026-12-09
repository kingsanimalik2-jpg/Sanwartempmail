# SANAWAR TEMP MAIL — Vercel Edition

A Vercel-ready temporary inbox website with a Black + Blue responsive UI. It uses Mail.tm as a third-party email provider.

## Deploy on Vercel (Android-friendly)
1. Download and extract this ZIP.
2. Upload all files and folders (`api`, `public`, `package.json`, `vercel.json`, `README.md`) to a GitHub repository. Keep the folder structure unchanged.
3. Open https://vercel.com and sign in with GitHub.
4. Tap **Add New → Project**, then import your repository.
5. Framework Preset: **Other**. Build Command: leave blank (or use `npm install` if Vercel requests it). Output Directory: `public` is not required because the rewrite serves `index.html` from the static root; do not set a custom output directory.
6. Tap **Deploy**.
7. Open the generated `.vercel.app` URL and press **Generate new email**.

## How the Vercel version works
- `/api/mailbox` creates a Mail.tm account and returns its bearer token to the browser.
- The browser stores its own temporary mailbox token in local storage so inbox sessions can survive serverless function restarts.
- `/api/messages` uses that token to list or read messages.
- No database, environment variable, or paid API key is required for the basic integration.

## Important security and reliability notes
- The bearer token grants access to that one disposable mailbox. It is stored in the browser's local storage and sent to this site's API when reading that mailbox. Do not share your browser/device while the temporary inbox is active; use **Generate new email** to switch addresses.
- This is a third-party Mail.tm integration. Domains, delivery, rate limits, availability, and provider terms are controlled by Mail.tm and may change.
- Temporary email is not suitable for banking, password recovery, sensitive accounts, or private communications. Use it only where temporary email is permitted.
- Vercel serverless functions are stateless; this version intentionally does not depend on in-memory sessions.
- The app displays email content as escaped plain text rather than executing remote HTML.
- No service can promise every verification email will arrive. Provider restrictions and sender-side blocking may apply.
