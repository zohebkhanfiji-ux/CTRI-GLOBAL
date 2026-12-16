import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { publicEnterprisePortfolio } from '../lib/public-enterprise-portfolio.mjs';
import { corporateIdentity } from '../lib/corporate-identity.mjs';
import { pages,groups } from '../app/site-data.js';
import { getPreviewSitemap,getIndexingReadiness } from '../lib/seo-contracts.mjs';
import { corporateGateway,assessInquiry } from '../lib/corporate-operations.mjs';
test('all ten public operating divisions have unique navigable pages',()=>{
  assert.deepEqual(publicEnterprisePortfolio.map(x=>x.id),['ctri-global','ad-astra','energy-america','ea-volt','ganymede-utilities','centauri-labs','centauri-bio-science','mutual-moon','crc-escrow','crc-gaming']);
  const routes=groups.flatMap(g=>g.items);
  for(const unit of publicEnterprisePortfolio){assert.ok(Object.hasOwn(pages,unit.id));assert.ok(routes.includes(unit.id));}
  assert.equal(new Set(routes).size,routes.length);
  const ganymede = publicEnterprisePortfolio.find(unit => unit.id === 'ganymede-utilities');
  assert.equal(ganymede.website, 'ganymede.gs');
  assert.equal(ganymede.pipeline, null);
  assert.match(pages['ganymede-utilities'].body, /engineering, procurement and construction division of Centauri Renewables Corporation/);
  assert.ok(getPreviewSitemap().some(route => new URL(route.url).pathname === '/explore/ganymede-utilities'));
});
test('canonical host and all sitemap URLs align while activation holds remain closed',()=>{
  assert.equal(corporateIdentity.siteUrl,'https://www.ctricorp.com');
  assert.ok(getPreviewSitemap().every(x=>new URL(x.url).hostname==='www.ctricorp.com'));
  assert.equal(getIndexingReadiness().publicIndexingEnabled,false);
  assert.equal(corporateGateway.crmWritesEnabled,false);
  assert.equal(corporateGateway.publicContactIntakeEnabled,false);
  for(const p of ['app/divisions/page.js','components/contact-journey-explorer.js']){
    const code=readFileSync(new URL('../'+p,import.meta.url),'utf8');
    assert.doesNotMatch(code,/proposed future corporate domain|proposed new corporate domain/);
  }
  assert.equal(assessInquiry({divisionId:'mutual-moon',intent:'safety'}).dispatch,false);
});
