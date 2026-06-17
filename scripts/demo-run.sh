#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

echo "✦ Aster Commerce OS demo"
echo

echo "1) Running tests"
npm run test

echo
echo "2) Generating launch packet"
npm run demo -- --idea "AI-generated trading journal templates for options traders"

echo
echo "3) Rendering dashboard"
npm run dashboard

echo
echo "4) Capturing Stripe Projects catalog"
npm run catalog

echo
echo "5) Creating Red Tier approval request"
npm run approval

echo
echo "Demo artifacts:"
echo "- output/dashboard.html"
echo "- output/ai-generated-trading-journal-templates-for-options-traders.md"
echo "- output/stripe-projects-catalog.txt"
echo "- output/approval-request.example.json"
echo
echo "Open dashboard:"
echo "file://$(pwd)/output/dashboard.html"
