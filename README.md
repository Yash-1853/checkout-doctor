# Checkout Doctor

**Meera is deciding whether to pause a sale.** Her store received 2,000 checkout clicks, just as usual. Payment success is still 80%. Why did 256 fewer shoppers pay?

A proposed Agent Studio workflow for Indian Shopify merchants using Magic Checkout. Independent concept by Yash Agrawal, IIM Bangalore. All customers, incidents and outcomes are simulated.

**[Download the complete reviewer kit](https://github.com/Yash-1853/checkout-doctor/archive/refs/heads/main.zip)** · [90-second video](demo.mp4) · [One-page product note](ProductNote.pdf) · [Illustrated flows](Flows.pdf)

Extract the ZIP and open **index.html**. Choose **Launch prototype** and **Play 90s tour**. For narration, enable **Read aloud** before playback. Prefer to explore? Follow the outlined action or interrupt the tour at any step. No installation or API key is required. GitHub displays HTML source, so open the downloaded file locally.

![Mobile cart incident in the simulated merchant dashboard](step0.png)

## What should Meera do?

| Try this | What changes |
|---|---|
| Investigate the drop → Run paired test | Compare two sets of local button clicks. An artificial upsell blocks six of ten original taps. |
| Try no improvement | The evidence cannot support a bypass. The trial is blocked. |
| Revoke permission or remove fallback | Even a successful replay cannot authorise a change. |
| Choose 500 shoppers per group and approve | Advance to results or stop and restore the previous setting. |
| Choose Price mismatch or Lower sales | The simulation reverses the change and records the reason. |
| Choose No lift | The result is zero. A historical shortfall does not guarantee recovery. |
| Switch to Bank outage, Tracking gap or Weak evidence | The agent leaves checkout alone and prepares a handoff. |

**₹3.84 lakh at risk** is the historical gap. **₹1.20 lakh of extra paid orders** is the separate simulated treatment estimate. Neither is verified net revenue.

## What changed after testing

- [AI vs rules](Experiment.md) – In 400 noisy synthetic scenarios, the model made 18 false cart calls versus 12 for the guarded rule. Only the merchant can approve a trial.
- [Five-year financial model](FinancialModel.xlsx) – The illustrative ₹88 annual contribution per store needs 5,682 stores to cover ₹5 lakh fixed costs. The estimated eligible cohort is 1,311. Start with a support-led investigation, then revisit pricing and costs.
- [Architecture](Architecture.md) – See the local implementation, proposed integrations and limits. The sandbox never connects to a merchant account.

## Review materials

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
