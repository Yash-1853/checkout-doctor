# From checkout click to a merchant decision

## Connected lab

[lab.html](lab.html) runs entirely in the browser. The storefront and merchant panel share a temporary bypass flag. A mobile retry uses the same click handler as replay. Stopping or completing the trial clears that flag. Repeated synthetic shopper profiles determine both groups. Doubling sample size repeats profiles and provides no additional statistical evidence.

The CSV parser accepts before and after aggregates for mobile and desktop. Expected opens equal current clicks times the previous device open rate. A fall of five percentage points prompts investigation. Below 200 clicks in any cell the lab holds. It also checks bank alerts, an eight-point payment success drop, impossible event counts and recent edits. These thresholds are assumptions. Imported data can never enable a trial.

Rules select a route. The hand-set classifier can veto the simulated cart trial. When available, the browser language model receives aggregate facts for an optional explanation. Its text cannot change eligibility. The last 30 sample ratings can persist locally and inform the next review. They never retrain the classifier. Audit events stay in memory unless exported.

## Reference dashboard

The standalone [prototype](prototype.html) includes the rendering, evidence lab, click simulator, classifier, policy and session state. The browser tour advances through nine states every ten seconds. Any manual workflow action interrupts playback. Optional narration uses the browser speech engine. All inputs are fictional.

### Reference implementation

| Component | Input and output | Boundary |
|---|---|---|
| Click test | Ten local button pairs. For the first six original buttons an artificial upsell stops event propagation. The comparison arm removes that listener. | This tests an event mechanism. It does not reproduce any live merchant fault. |
| Classifier | Five binary inputs and hand-set counts generate a ranked class. Absent or contradictory corroboration yields a hold. | No external model, learned production rates or calibrated probabilities. |
| Trial eligibility | Require reproduced mobile failure, improvement, permission and fallback. A model veto can stop the simulation. Only the owner can approve. | Role and configuration checks are simulated flags. |
| Outcome | The base fixture uses 32% and 48%. Sample size, zero lift and safety stops change the output. | The interval assumes independent random assignment. No live traffic is split. |
| Audit | Downloadable JSON includes time, action, decision, evidence and result. | Local session memory only. Reload clears the session. |

## Proposed production path

1. Join consented checkout sessions to deduplicated paid orders. Compare the same device, source and time window. Verify pixel gaps against server-side order status.
2. Rank alternative explanations. Retrieve authorised change records and approved troubleshooting steps. A production agent could select the next read-only test and cite supporting event IDs. Ignore instructions embedded in logs.
3. Use an isolated copy of the storefront. Test one flag at a time, stopping before payment. If a bank incident or tracking gap explains the signal, send a diagnostic packet to the relevant team for review.
4. Require an owner-approved, short-lived change with previous value, scope, expiry, idempotency key and automatic rollback. Only a preconfigured flag may change. The agent cannot edit arbitrary store code.
5. Monitor duplicate orders, price mismatches and paid value per visitor. A total outage needs safe restoration, never an intentionally broken control. Keep observational recovery distinct from randomised evidence.
6. Reconcile late payments, refunds, returns and lost upsells. Review causes and overrides independently. Require a time-separated and merchant-separated evaluation before changing decision policy.

See [the experiment](Experiment.md) and [research appendix](Research.pdf) for assumptions and pilot gates.
