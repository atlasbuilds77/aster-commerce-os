import { buildLaunchPacket } from './demo.mjs';

const packet = buildLaunchPacket('AI-generated trading journal templates for options traders');

if (!packet.idea) throw new Error('missing idea');
if (!packet.products?.length) throw new Error('missing products');
if (!packet.redTierApprovals?.length) throw new Error('missing red tier approvals');
if (!packet.providerPlan?.length) throw new Error('missing provider plan');
if (!packet.nextActions?.includes('Record demo video')) throw new Error('missing demo next action');
if (!packet.metrics?.redTierActionsBlocked) throw new Error('missing metrics');
if (!packet.offerCopy?.headline) throw new Error('missing offer copy');

console.log('PASS');
