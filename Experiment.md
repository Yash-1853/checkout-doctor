# Would a model improve the merchant decision?

**Decision.** Keep the guarded rule as the safety baseline. These synthetic cases do not justify allowing AI to change a storefront. In a proposed pilot, measure the value of ranking diagnostic tests separately from choosing the remedy.

| Synthetic input set | Method | Correct out of 400 | False cart diagnoses | Missed carts out of 100 |
|---|---|---:|---:|---:|
| Cleaner | Simple rule | 310 | 15 | 36 |
| Cleaner | Guarded rule | 323 | 4 | 23 |
| Cleaner | Naive Bayes | 324 | 5 | 20 |
| Noisy | Simple rule | 221 | 31 | 72 |
| Noisy | Guarded rule | 206 | 12 | 73 |
| Noisy | Naive Bayes | 202 | 18 | 69 |

False cart diagnoses count non-cart incidents labelled as cart faults, before permission checks. They are not executed changes. The simple rule scored highest in noisy cases but made 19 more false cart calls than the guarded rule. The guarded rule missed four more true carts than the model. Which error is costlier must be established with merchants.

## Reproduce the experiment

Download the repository, extract it and run these commands with Node 18 or later. No dependencies, API keys or merchant data are needed. The first command regenerates the CSV and JSON.

```sh
node evaluation.js
node workflow.test.js
```

[Generator and scoring](evaluation.js) · [800 labelled scenarios](incidents.csv) · [Confusion matrices](results.json) · [Workflow checks](workflow.test.js)

The generator fixes the seed at 2511442 and assigns 100 cases each to cart, bank, tracking and hold in each set. Five flags are sampled independently given that label. The noisy set increases coincidental releases, missing evidence and contradictory indicators. The code includes both probability tables. The labels come from the simulation, with no independent merchant adjudication. The model has hand-set counts fixed before scoring. These results describe sensitivity to assumptions and cannot establish field accuracy.

- The simple rule prioritises a bank signal, then a tracking mismatch, then fewer opens plus a recent change.
- The guarded rule requires exactly one corroborating signal. Cart diagnosis also requires fewer opens and improvement on replay.
- The classifier uses the same corroboration check, three Bernoulli likelihoods and a normalised score threshold of 0.8. The fourth outcome is abstention.
- In each matrix, rows are true labels and columns are predictions, ordered cart, bank, tracking, hold.

## What a real test would change

Obtain consent for historical incident timelines. Ask two reviewers to label causes without seeing predictions. Split by merchant and time, preserve actual class prevalence and estimate the costs of wrong changes versus delayed fixes. Report per-class precision, coverage, median resolution time, overrides and net contribution after returns. Do not grant automatic write authority.
