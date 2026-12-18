CARD DEAL PRO — v1.8.1 DEPLOYMENT RELEASE
========================================
This is the guided v1.8 workflow with deployment/cache improvements.

UPGRADE AN EXISTING GITHUB PAGES SITE
1. Back up your current repository (Code > Download ZIP) and, if you use optional saved deals, export them via Settings > Optional saved deals > Export history backup. Finish your current deal.
2. Extract this archive. Upload or copy the following files to the EXISTING Pages publishing folder (root or /docs, depending on Settings > Pages):
   index.html
   app.js
   deal-engine.js
   manifest.json
   sw.js
   icon-192.png
   icon-512.png
   .nojekyll (optional for basic static hosting; recommended)
   README.txt (optional documentation)
   Keep the exact names. Upload the individual files, not the ZIP or a containing directory.
3. Commit them together, e.g. "Deploy Card Deal Pro v1.8.1 guided workflow". If your branch is protected, use a pull request and merge it to the existing publishing branch.
4. Under Settings > Pages, preserve your current publishing source. For a branch-based setup it is usually main / (root); if the existing site uses /docs or another branch, retain that instead. Check Actions for deployment success, then use the existing Pages URL.
5. On your phone, open the existing HTTPS Pages URL in Chrome. Confirm the header says v1.8.1. Close the installed app, reopen the URL online, and reload if necessary. Avoid clearing site data unless you understand that saved deals/bundles may be erased. The new service worker presents a refresh notice on later updates without automatically interrupting your current deal.
6. If not already installed, in Chrome's menu choose Install app or Add to Home screen when available. If already installed, no new app is normally needed.
7. In the app, Settings > ChatGPT Project setup > Copy Project instructions. Replace the instructions in your existing ChatGPT sports card project. The JSON import workflow does not require API keys.

SMOKE TEST AFTER PUBLISHING
- Intake opens first; type an example card, asking 65, then select known market value and enter comp 100. The verdict should calculate.
- With Resell ON and default fees/25% ROI, the ceiling is around $65.08. With Resell OFF and no premium or personal budget, maximum is $100.
- Enter a counteroffer, switch between steps, check the live score and verify copied reply.
- Test a sample exact-match JSON import (using real verified comp data); check source review. Test bundle, trade, and local CSV collection import if you use them.
- After loading online, switch to airplane mode and reopen to check offline calculations; research needs internet. Test camera and clipboard on the target phone, as permissions and device/browser vary.
- If an update fails, revert the deployment commit using GitHub (or upload previous backed-up files to the same source). Verify the old version and refresh. Do not delete site data merely to switch versions.

FEATURES
Intake > Evaluate > Negotiate. Resell toggle accessible throughout; personal collection uses fair market pricing and budget. Current deal state carried between stages. Six-month market reference, not automatic history. Existing optional saved deals and bundle storage are retained. No new server, API key or paid subscription. Collection CSV is processed locally for this session only. Photo research uses ChatGPT. Score is a heuristic; fees and grading probabilities are estimates. Prioritize 30-day verified comps; expand to 90 if sparse, older reference only.

CHECKS COMPLETED
JavaScript syntax, pricing engine, simulated DOM navigation, scoped service worker cache behavior, and all static assets served successfully from a local repository-style HTTP directory. Full interactive browser/device validation and actual GitHub deployment are not represented as completed.
