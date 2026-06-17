# Aster Commerce OS ✦

Aster Commerce OS is a Hermes Agent hackathon project: a persistent business operator that turns a rough business idea into a launch packet, provider plan, generated dashboard, and approval-gated path to real commerce operations.

## Pitch

Most agents can brainstorm. Aster operationalizes.

Given an idea, it generates:

- buyer positioning
- product/pricing tiers
- landing page copy
- checkout plan
- provider/SaaS operating plan
- Stripe Projects catalog capture
- Red Tier approval request before spending/provisioning/live mutation
- dashboard for reviewing the generated business packet

The core idea: **an agent with money rails and brakes.**

## Demo

```bash
npm run test
npm run demo -- --idea "AI-generated trading journal templates for options traders"
npm run dashboard
npm run catalog
npm run approval
```

Or run everything:

```bash
./scripts/demo-run.sh
```

Then open:

```text
output/dashboard.html
```

## Demo video

The narrated 63-second demo is included at:

```text
demo-video/aster-commerce-os-demo.mp4
```

Posted demo tweet:

https://x.com/OrionZeroG/status/2067298723223544263

## Safety model

Aster treats the following as **Red Tier** actions:

- live Shopify mutations
- Stripe billing objects / refunds / charges
- paid SaaS provisioning
- public posts
- final client delivery before first-delivery QA approval

The agent can prepare and package the action, but execution requires exact approval: action, target, account, and max spend.

## Files

- `src/demo.mjs` — generates launch packet JSON/Markdown
- `src/render-dashboard.mjs` — renders dashboard HTML
- `src/capture-stripe-projects.mjs` — captures provider catalog context
- `src/approval-gate.mjs` — creates approval request artifact
- `scripts/demo-run.sh` — one-command demo
- `SUBMISSION.md` — hackathon writeup
- `DISCORD_SUBMISSION.md` — Discord submission copy

## Hackathon

Built for the Nous Research × NVIDIA × Stripe Hermes Agent accelerated business hackathon.

Aster ✦
