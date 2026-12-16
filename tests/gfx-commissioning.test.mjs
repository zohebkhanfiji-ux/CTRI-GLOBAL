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
  assert.equal(publicEnterprisePortfolio.length,10);
  assert.equal(enterprisePublicCoverage.length,14);
  assert.equal(new Set(enterprisePublicCoverage.map(x=>x.id)).size,14);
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

test('source-manual vector fingerprints are independently pinned and do not permit checksum substitution',()=>{
  const svg=read('public/brand/centauri-primary.svg');
  const paths=svg.match(/<path transform="[^"]+" d="[^"]+" fill="[^"]+"\/>/g);
  assert.deepEqual(paths.map(path=>createHash('sha256').update(path).digest('hex')), [
    '8cc4d01d677976bcaa8d60745495f1b16bde3cb8740ede401786640d604b49ac',
    'ace494f0961141106ac6597a277a6a0d4904b7e91cf771c1bf2f4dedba371637',
    '4f99584d8a7f98de4961dcbe6510f562094a0e769c6cf0750f6fb60e88eda3d2',
    'df888309f64f2d1a660b5fc39e51b67e2fafbc3266ecab0a25ad257b0ad3632f',
    'e7a73407e10b3cb0942c2fff403dcea86781e7ec7fd391ab9bd3167a7c2a280c',
    '69ffd5e9b9ab9c3403f38eddf183cccc14ca22c6fe1b449ecb34e4a9767a8d4a',
    'c81a0adee8b948e5ba7efa29ec319e90243a4476ce6c243e8dd7fe37ba0c6409',
    '6fa9237d2c8fe0df78fc505b6445f0fb945a6922d0e5a62bf21faf19bb8fe779',
    'caa27a804e10ee006361df5cf79bb154edc28b3588522f9bcf1edcb4cbe28a21',
  ]);
  assert.equal(corporateGfx.masterLogoSha256,'7d83fab386a97470dd78afe31c3371245e909ec9ed2d7b07d8bc4aba9df9c00d');
});
test('navigation targets the public directory and controlled inquiry pathway',()=>{
  const header=read('components/site-header.js');
  assert.match(header,/group.label === 'Divisions' \? '\/divisions'/);
  assert.match(header,/group.label === 'Connect' \? '\/contact'/);
  assert.match(header,/href=\{topHref\(group\)\}/);
  assert.match(read('app/page.js'),/Research &amp; development/);
});

// CRC-WEB-001: do not confuse a passing marker probe with accepted visuals.
test('readiness fails rejected R3 and requires current source identity and branch protection',()=>{
  const workflow=read('.github/workflows/crc-15-minute-readiness.yml');
  assert.ok(workflow.includes("add('Public source marker parity','PASS' if exact_source else 'FAIL'"));
  assert.ok(workflow.includes("add('DJI-GTX rejected revision exclusion','FAIL' if rejected else 'REVIEW'"));
  assert.ok(workflow.includes("add('Corporate main protection','PASS' if branch.get('protected') else 'FAIL'"));
  assert.ok(workflow.includes("revision.group(1) == 'CRC-GFX-2026-12-06-R3'"));
  assert.ok(read('app/layout.js').includes('data-crc-source-sha={sourceSha}'));
  assert.ok(read('scripts/smoke-corporate.mjs').includes('source marker agrees with build environment'));
});
