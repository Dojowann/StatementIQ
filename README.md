# StatementIQ

StatementIQ is a local-first bank statement analysis and safe-to-spend budgeting tool.

## GitHub Pages setup

1. Upload all files in this folder to the root of your GitHub repository.
2. Make sure the main file is named exactly `index.html`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/root**
5. Save.
6. Wait 1–3 minutes and refresh your GitHub Pages URL.

## Important

For a root GitHub Pages URL, GitHub requires an `index.html` file at the selected Pages folder. If the file is named `statementiq.html`, the root URL will show a 404.

## AI Worker

The app works without AI. To enable AI explanations, deploy `worker/statementiq-worker.js` to Cloudflare Workers and paste the Worker URL inside the app.
