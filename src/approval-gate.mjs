import fs from 'node:fs';
import path from 'node:path';

const approval = {
  tier: 'RED',
  action: 'provision_service',
  provider: 'render/static-site',
  maxSpendUsd: 0,
  requiresExplicitApproval: true,
  status: 'blocked_until_orion_approves',
  requiredApprovalPhrase: 'Aster, approve provisioning render/static-site with max spend $0 for hackathon/aster-commerce-os'
};

const outDir = path.resolve('output');
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, 'approval-request.example.json');
fs.writeFileSync(out, JSON.stringify(approval, null, 2));
console.log(`approval_request=${out}`);
