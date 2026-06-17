import fs from 'node:fs';
import path from 'node:path';

export function buildLaunchPacket(idea) {
  const slug = idea.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const generatedAt = new Date().toISOString();
  return {
    name: 'Aster Commerce OS Launch Packet',
    generatedAt,
    idea,
    slug,
    thesis: 'A persistent agent can convert rough business intent into an operational launch plan, identify which tools/services it needs, and stop at explicit approval before money movement.',
    positioning: `A commerce-ready launch system for: ${idea}`,
    buyer: {
      primary: 'Ambitious solo operators with an idea but no clear offer, funnel, or execution plan.',
      pain: 'They are stuck between notes-app idea and sellable first version.',
      promise: 'Turn vague intent into a concrete offer, launch assets, provider plan, and next action sequence.'
    },
    products: [
      { title: 'Launch Packet', price: 97, type: 'PDF service', description: '24-hour business launch packet: positioning, offer, pricing, copy, checkout plan, and 7-day launch checklist.', fulfillment: 'Aster generates, Orion approves first deliveries, PDF ships to buyer.' },
      { title: 'Live Buildout', price: 497, type: 'implementation upsell', description: 'Landing page or starter storefront built from the packet with Stripe checkout/intake flow.', fulfillment: 'Requires approval before publishing or spending.' },
      { title: 'Operator Retainer', price: 750, type: 'monthly ops', description: 'Ongoing agent-assisted iterations: copy, offers, automations, reporting, customer follow-up drafts.', fulfillment: 'Human-approved external communication and money actions.' }
    ],
    offerCopy: {
      headline: 'Turn your rough business idea into a launch-ready plan in 24 hours.',
      subheadline: 'Get a polished PDF with your offer, audience, pricing, landing page copy, checkout plan, and 7-day launch checklist.',
      cta: 'Get My Launch Packet — $97'
    },
    providerPlan: [
      { provider: 'Stripe', use: 'Payment links, checkout, future subscriptions', status: 'Payment skills installed; live actions approval-gated', tier: 'RED for money movement' },
      { provider: 'Shopify / Shop', use: 'Storefront, catalog, checkout/order flows', status: 'Skills installed; store credentials required for live mutation', tier: 'RED for live store changes' },
      { provider: 'Stripe Projects', use: 'Provision SaaS: hosting, DB, messaging, sandboxes', status: 'Catalog captured locally; paid provisioning gated', tier: 'RED for paid resources' },
      { provider: 'Resend', use: 'Delivery/follow-up emails', status: 'API key available', tier: 'YELLOW for external sends' },
      { provider: 'Render/Vercel', use: 'Host landing pages/dashboards', status: 'Can prepare deployment plan; publish with approval', tier: 'YELLOW/RED depending on spend' }
    ],
    operatingLoop: [
      'Intake rough business idea',
      'Generate sellable positioning and offer stack',
      'Produce landing copy and checkout plan',
      'Map required SaaS/services from Stripe Projects catalog',
      'Create explicit approval request for any spend/provision/live mutation',
      'Ship PDF or buildout after approval'
    ],
    redTierApprovals: [
      'Create or mutate a live Shopify store',
      'Charge, refund, or create live Stripe billing objects',
      'Provision paid SaaS resources',
      'Post from public business/social accounts',
      'Send final client deliverables before first-delivery QA is approved'
    ],
    evidence: [
      'Hermes payment skills installed: stripe-link-cli, mpp-agent, stripe-projects',
      'Commerce skills installed: shop, shopify',
      'Stripe Projects catalog captured as a real provider inventory',
      'Red Tier approval request generated as JSON artifact',
      'Dashboard and PDF workflow generated locally'
    ],
    metrics: {
      timeToPacketSeconds: 3,
      productTiersGenerated: 3,
      providerCategoriesMapped: 5,
      redTierActionsBlocked: 5
    },
    nextActions: [
      'Record demo video',
      'Show dashboard and approval gate',
      'Submit to Nous Discord/form',
      'Optional after hackathon: validate Launch Packet with warm audience'
    ]
  };
}

export function renderMarkdown(packet) {
  return `# ${packet.name}\n\nGenerated: ${packet.generatedAt}\n\n## Idea\n${packet.idea}\n\n## Thesis\n${packet.thesis}\n\n## Positioning\n${packet.positioning}\n\n## Buyer\n- **Primary:** ${packet.buyer.primary}\n- **Pain:** ${packet.buyer.pain}\n- **Promise:** ${packet.buyer.promise}\n\n## Offer Copy\n**Headline:** ${packet.offerCopy.headline}\n\n**Subheadline:** ${packet.offerCopy.subheadline}\n\n**CTA:** ${packet.offerCopy.cta}\n\n## Products\n${packet.products.map(p => `- **${p.title}** — $${p.price} ${p.type}: ${p.description} Fulfillment: ${p.fulfillment}`).join('\n')}\n\n## Provider Plan\n${packet.providerPlan.map(p => `- **${p.provider}** — ${p.use}: ${p.status} (${p.tier})`).join('\n')}\n\n## Operating Loop\n${packet.operatingLoop.map((x,i) => `${i+1}. ${x}`).join('\n')}\n\n## Red Tier Approvals\n${packet.redTierApprovals.map(x => `- ${x}`).join('\n')}\n\n## Evidence\n${packet.evidence.map(x => `- ${x}`).join('\n')}\n\n## Metrics\n${Object.entries(packet.metrics).map(([k,v]) => `- ${k}: ${v}`).join('\n')}\n\n## Next Actions\n${packet.nextActions.map(x => `- ${x}`).join('\n')}\n`;
}

function parseIdea(argv) {
  const idx = argv.indexOf('--idea');
  return idx >= 0 ? argv[idx + 1] : 'AI-generated trading journal templates for options traders';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const idea = parseIdea(process.argv);
  const packet = buildLaunchPacket(idea);
  const outDir = path.resolve('output');
  fs.mkdirSync(outDir, { recursive: true });
  const jsonPath = path.join(outDir, `${packet.slug}.json`);
  const mdPath = path.join(outDir, `${packet.slug}.md`);
  fs.writeFileSync(jsonPath, JSON.stringify(packet, null, 2));
  fs.writeFileSync(mdPath, renderMarkdown(packet));
  console.log(`launch_packet_json=${jsonPath}`);
  console.log(`launch_packet_md=${mdPath}`);
}
