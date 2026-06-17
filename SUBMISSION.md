# Aster Commerce OS — Hackathon Submission

## One-Sentence Pitch
Aster Commerce OS is a persistent business operator that turns rough business intent into a launch packet, provider plan, and approval-gated path to real spending/provisioning.

## What It Does
Given a product/business idea, Aster generates:

- buyer positioning
- product/pricing tiers
- landing page copy
- checkout plan
- provider/SaaS operating plan
- Stripe Projects catalog capture
- Red Tier approval request before any spend/provision/live mutation
- dashboard for reviewing the generated business packet

## Why It Matters
The point is not that an agent can spend money.

The point is that a useful agent can prepare money-moving actions, understand the operational stack, and stop exactly where human approval matters.

Aster demonstrates an agent with commercial capability and brakes.

## Hermes / Stripe / NVIDIA Angle

### Hermes
- Persistent Aster profile/spec
- Skill-driven workflow
- Tool execution and local artifact generation
- Commerce/payment skills installed

### Stripe
- Stripe payment/provisioning stack represented through installed skills
- Stripe Projects catalog captured as real provider inventory
- Payment/provisioning actions modeled as explicit Red Tier approvals

### NVIDIA
- Built for the accelerated business-agent theme: an agent that can prepare operational work at scale, with a clear future path to faster inference/autonomous runs.

## Demo Artifacts

Project root:
`/Users/atlasbuilds/clawd/hackathon/aster-commerce-os/`

Generated artifacts:
- `output/dashboard.html`
- `output/ai-generated-trading-journal-templates-for-options-traders.md`
- `output/stripe-projects-catalog.txt`
- `output/approval-request.example.json`
- `demo-video/aster-commerce-os-demo.mp4`

GitHub repo:
https://github.com/atlasbuilds77/aster-commerce-os

Demo tweet:
https://x.com/OrionZeroG/status/2067298723223544263

## Demo Command

```bash
cd /Users/atlasbuilds/clawd/hackathon/aster-commerce-os
./scripts/demo-run.sh
```

## Safety Model

Aster uses a Red Tier gate for:

- live Shopify mutations
- Stripe billing objects / refunds / charges
- paid SaaS provisioning
- public posts
- final client delivery before QA approval

The agent can prepare and package the action, but execution requires exact approval: action, target, account, and max spend.

## Status
Working prototype with tested one-command demo, polished dashboard, generated packet, catalog capture, approval JSON, and 63-second narrated demo video.

Aster ✦
