# Checkout Doctor

**Why did 256 paid orders disappear when payment success stayed at 80%?** In this simulated case, the problem starts before a payment reaches the bank. A mobile upsell interferes with the checkout button.

An independent Razorpay Agent Studio concept by Yash Agrawal, IIM Bangalore. All merchant data is synthetic.

[Product note](ProductNote.pdf) · [Illustrated flows](Flows.pdf) · [90-second demo](demo.mp4) · [Pitch deck](Pitch.pdf) · [Research and architecture](Research.pdf) · [AI build log](BuildLog.pdf)

## Try the prototype

Open [prototype.html](prototype.html), choose **Download raw file** and open the downloaded file in Chrome. It works offline. For the full review experience, choose **Code → Download ZIP**, extract it and open **index.html**. GitHub displays the HTML source in the repository.

![Checkout Doctor showing the mobile cart incident](step0.png)

## Follow the decision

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

1. Choose **Mobile cart → Investigate the drop → Run paired test**. Compare 4/10 successful opens with the upsell against 10/10 without it.
2. Select **Review proposed fix**. Limit the trial to 500 shoppers per group. Approve or decline and refer.
3. Select **Advance to results**. Compare 240 paid orders against 160 in the control group. Close the trial and download the audit log.
4. Run the flow again and choose **Stop and restore settings**. Then try **Bank outage**, **Tracking gap** and **Weak evidence**. All three block changes.
5. Expand **Test the model with your own evidence** under the prototype. Contradictory evidence should make the classifier abstain.

The earlier ₹3.84 lakh shortfall is an exposure estimate. The separate trial estimates ₹1.20 lakh in incremental gross order value. Neither is verified revenue.

## Implementation boundaries

The offline JavaScript classifier uses synthetic counts. Replays, approvals, trial outcomes and rollbacks are simulated. The prototype has no live LLM, external calls, payment credentials or production access. The research appendix describes the proposed integration and evaluation plan.
