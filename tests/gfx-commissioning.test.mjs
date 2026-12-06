import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { corporateGfx } from '../lib/corporate-gfx-contract.mjs';
import { enterprisePublicCoverage, sharedEnterpriseCoverage } from '../lib/enterprise-public-coverage.mjs';
import { publicEnterprisePortfolio } from '../lib/public-enterprise-portfolio.mjs';
import { crcLaunchBoundary } from '../lib/division-operating-chains.mjs';
import { corporateGateway } from '../lib/corporate-operations.mjs';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Centauri original nine vector paths and clear-space canvas retain exact bytes',()=>{
  const svg=read('public/brand/centauri-primary.svg');
  assert.equal(createHash('sha256').update(svg).digest('hex'),corporateGfx.masterLogoSha256);
  assert.equal((svg.match(/<path /g)||[]).length,9);
  assert.match(svg,/viewBox="260 315 1400 510"/);
  assert.doesNotMatch(svg,/<script|<foreignObject|href=/i);
  assert.match(read('components/site-header.js'),/CorporateMasterLogo/);
  assert.match(read('app/layout.js'),/CorporateMasterLogo/);
});
test('corporate palette and all registered presentation units are source-bound',()=>{
  const css=read('app/corporate-gfx.css');
  for(const color of Object.values(corporateGfx.palette))assert.ok(css.toUpperCase().includes(color.toUpperCase()),color);
  assert.match(css,/prefers-reduced-motion/);
  assert.equal(publicEnterprisePortfolio.length,9);
  assert.equal(enterprisePublicCoverage.length,13);
  assert.equal(new Set(enterprisePublicCoverage.map(x=>x.id)).size,13);
  assert.deepEqual(sharedEnterpriseCoverage.map(x=>x.id),['crc-command','ea-solar','finance','legal']);
  assert.equal(sharedEnterpriseCoverage.filter(x=>x.href).length,1);
  assert.match(read('app/page.js'),/EarthStarsJourney/);
  assert.match(read('app/divisions/page.js'),/EnterpriseCoverage/);
});
test('public website changes cannot activate commercial, data or release gates',()=>{
  for(const gate of ['publicIndexingApproved','crmDispatchEnabled','emailSendingEnabled','productionPromotionApproved'])assert.equal(crcLaunchBoundary[gate],false,gate);
  assert.equal(corporateGateway.publicContactIntakeEnabled,false);
  assert.equal(corporateGateway.crmWritesEnabled,false);
  assert.match(read('app/api/inquiry/route.js'),/CRC_INTAKE_NOT_AUTHORIZED/);
  assert.match(read('.github/workflows/crc-15-minute-readiness.yml'),/Master logo exact source bytes/);
});
