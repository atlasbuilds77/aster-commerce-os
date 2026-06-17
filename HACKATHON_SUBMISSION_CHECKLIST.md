# Aster Commerce OS Hackathon Submission Checklist

## Submission Goal
Submit **Aster Commerce OS** to the Hermes Agent Accelerated Business Hackathon as a demo of an agent that can prepare and operate a micro-business workflow with payment/provisioning rails and explicit safety gates.

## Positioning
This is **not** being launched publicly through Orion's trading X right now.

Use it as a hackathon project/demo first.

## Submission Requirements From Nous Post
- [x] 1–3 minute demo video
- [x] Tweet demo tagging `@NousResearch`
- [x] Short writeup
- [ ] Drop link in Nous Discord submissions channel
- [ ] Fill out submission form
- [ ] Submit by EOD Tuesday, June 30

Tweet URL: https://x.com/OrionZeroG/status/2067298723223544263
GitHub repo: https://github.com/atlasbuilds77/aster-commerce-os

## Demo Asset Paths
- Project root: `/Users/atlasbuilds/clawd/hackathon/aster-commerce-os/`
- Dashboard: `output/dashboard.html`
- Demo script: `DEMO_SCRIPT.md`
- Submission writeup: `SUBMISSION.md`
- Plan: `/Users/atlasbuilds/clawd/docs/plans/2026-06-17-aster-commerce-os-hackathon.md`

## Demo Commands
```bash
cd /Users/atlasbuilds/clawd/hackathon/aster-commerce-os
npm run test
npm run demo -- --idea "AI-generated trading journal templates for options traders"
npm run dashboard
npm run catalog
npm run approval
open output/dashboard.html
```

## 1–3 Minute Video Structure

### 0:00–0:15 Hook
"Most agents can brainstorm a business idea. Aster turns it into an operating packet — products, pricing, provider plan, and an approval-gated path to spending/provisioning."

### 0:15–0:45 Show Input → Output
Run the demo command and show generated launch packet files.

### 0:45–1:20 Show Dashboard
Open `output/dashboard.html` and show:
- products
- provider plan
- Red Tier approval gate
- next actions

### 1:20–1:45 Show Stripe Projects Catalog
Show `npm run catalog` output proving it can inspect real provisionable services.

### 1:45–2:10 Show Safety Gate
Show `approval-request.example.json` and explain: Aster prepares money/provisioning actions, but does not execute them without explicit approval.

### 2:10–2:30 Close
"Aster Commerce OS is a business operator with brakes: it can prepare the launch, know what to buy/provision, and stop exactly where human approval matters."

## Tweet Draft
Built **Aster Commerce OS** for the @NousResearch × @NVIDIAAI × @stripe Hermes Agent business hackathon.

It turns a rough business idea into:
- product/pricing structure
- launch packet
- provider/SaaS plan
- Stripe Projects catalog capture
- Red Tier approval gate before spending or provisioning

Agent with money rails and brakes.

[demo video]

## What To Improve Before Submission
- [ ] Make dashboard visually sharper
- [ ] Add screen-recordable one-command demo script
- [ ] Add richer generated packet content
- [ ] Add fake/sample intake-to-PDF flow
- [ ] Optional: use Stripe Projects to initialize local project, but do not provision paid services without approval
- [ ] Record demo video
- [ ] Post from a context-appropriate account, not necessarily Orion trading X

Aster ✦
