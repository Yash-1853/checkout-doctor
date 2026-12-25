# Checkout Doctor

**Meera is deciding whether to pause a sale.** Her store received 2,000 checkout clicks, just as usual. Payment success is still 80%. Why did 256 fewer shoppers pay?

A proposed Agent Studio workflow for Indian Shopify merchants using Magic Checkout. Independent concept by Yash Agrawal, IIM Bangalore. All demo customers, incidents and outcomes are simulated. Public merchant reports are separately attributed.

**[Download the complete reviewer kit](https://github.com/Yash-1853/checkout-doctor/archive/refs/heads/main.zip)** · [Original dashboard video](demo.mp4) · [One-page product note](ProductNote.pdf) · [Original flows](Flows.pdf)

Extract the ZIP and open **index.html**. Choose **Launch checkout lab** and **Play 90s tour**. For narration, enable **Read aloud** before playback. Prefer to explore? Follow the outlined action or interrupt the tour at any step. No installation or API key is required. GitHub displays HTML source, so open the downloaded file locally.

## What public merchant reports changed

[Research.pdf, pages 6–8](Research.pdf#page=6) · [20 coded Shopify reviews](MerchantEvidence.csv)

One merchant could not tell when checkout broke. Another reported different test and live behaviour. Eight reviews mention a specific support or integration wait. Five have similar wording on one date. Treating those five as one leaves four delay reports in 16 records. No review confirms an upsell as the cause.

Start by locating the last successful checkout and reproducing the live path. A second tap or a native Shopify completion may explain a missing Magic Checkout open. Reconcile paid orders before estimating loss. These are proposed production checks. The lab illustrates a narrower simulated conflict.

## Try the connected storefront

1. Tap checkout on the simulated mobile store. Compare desktop, then return to mobile. Investigate the lost opens and run the paired test. Six of ten taps fail with the upsell active.
2. Remove fallback access. Approval is blocked. Restore access, approve 500 shoppers per group and retry checkout on mobile. Finish payment, then compare the two simulated groups.
3. Repeat with a price mismatch to restore the original setting. Inspect History. Rate the recommendation and reopen the same scenario to see the feedback.
4. Import [bank.csv](bank.csv) or [mixed.csv](mixed.csv) to see why the agent holds the change. Try [tracking.csv](tracking.csv), [healthy.csv](healthy.csv) or edit [cart.csv](cart.csv) to test a different drop. CSV analysis is read-only. Use synthetic data only.

The optional on-device explanation requires an installed, supported browser model. Otherwise the lab shows a labelled rule summary. The original dashboard, video and illustrated flows document the earlier design.

**₹3.84 lakh at risk** is the historical gap. **₹1.20 lakh of extra paid orders** is the separate simulated treatment estimate. Neither is verified net revenue.

## What changed after testing

- [AI vs rules](Experiment.md) – In 400 noisy synthetic scenarios, the model made 18 false cart calls versus 12 for the guarded rule. Only the merchant can approve a trial.
- [Five-year financial model](FinancialModel.xlsx) – The illustrative ₹88 annual contribution per store needs 5,682 stores to cover ₹5 lakh fixed costs. The estimated eligible cohort is 1,311. Start with a support-led investigation, then revisit pricing and costs.
- [Architecture](Architecture.md) – See the local implementation, proposed integrations and limits. The sandbox never connects to a merchant account.

The Pricing tab tests three alternatives. At ₹1,200 a year, 353 of 871 active stores must subscribe to close the year-five gap, before sales costs. [Merchant validation plan](Validation.md) covers what we still need to learn.

## Review materials

[Connected lab](lab.html) · [Lab tests](lab.test.js) · [Original dashboard](prototype.html)

Run `node lab.test.js`, `node workflow.test.js` and `node evaluation.js` from the extracted folder. The last two cover the reference workflow and classifier benchmark.


[Pitch](Pitch.pdf) · [Research and sources](Research.pdf) · [AI build log](BuildLog.pdf) · [Prototype source](prototype.html) · [Dataset](incidents.csv) · [Evaluation code](evaluation.js) · [Test results](results.json) · [Workflow tests](workflow.test.js)
```mermaid
flowchart TD
 A["Paid orders fall"] --> B{"Where does the funnel change?"}
 B -->|Before payment| C["Compare devices and replay the cart"]
 B -->|Issuer declines| D["Refer to payments operations"]
 B -->|Missing or conflicting signals| E["Verify tracking or wait for evidence"]
 C --> F{"Reproduced with a safe fallback?"}
 F -->|No| G["Prepare a support handoff"]
 F -->|Yes| H{"Owner approves the scope?"}
 H -->|Decline| G
 H -->|Approve| I["Run a limited trial"]
 I -->|Stop or safety issue| J["Restore prior settings"]
 I -->|Sample complete| K["Estimate extra paid orders"]
 K --> J
```
