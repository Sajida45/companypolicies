# Company Policies Assistant
Static chat website (HTML/CSS/JS) for the n8n "company-policies" workflow.

- `index.html`, `style.css`, `script.js` – the website
- `workflow.json` – n8n workflow export (import via n8n > Import from file; reconnect Google Gemini credentials)

Setup: in the n8n Chat Trigger enable "Make Chat Publicly Available" and add your site's origin to Allowed Origins, then publish the workflow.
Host with GitHub Pages (Settings > Pages > main branch).
