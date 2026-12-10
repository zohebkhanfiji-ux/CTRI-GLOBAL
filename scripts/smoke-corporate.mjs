import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { pages } from '../app/site-data.js';
import { corporateIdentity } from '../lib/corporate-identity.mjs';
import { corporateGfx } from '../lib/corporate-gfx-contract.mjs';

const server = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'start', '--', '--hostname', '127.0.0.1', '--port', '3100'], { stdio: 'inherit', detached: process.platform !== 'win32' });
const base = 'http://127.0.0.1:3100';
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error('Application server exited before smoke tests');
    try { ready = (await fetch(base, { signal: AbortSignal.timeout(1000) })).ok; } catch {}
    if (ready) break;
    await delay(500);
  }
  assert.ok(ready, 'Production server must start');
  const paths = ['/', ...Object.keys(pages).map(slug => '/explore/' + slug)];
  for (const path of paths) {
    const response = await fetch(base + path, { signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('x-robots-tag') || '', /noindex/);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    const html = await response.text();
    assert.ok(html.includes(corporateIdentity.name), path + ' company identity');
    assert.doesNotMatch(html, /Centauri Renewable Corporation(?!s)/, path);
    assert.ok(html.includes('https://www.ctricorp.com'), path + ' canonical site');
    if (path === '/') {
      assert.ok(html.includes('<title>' + corporateIdentity.name + '</title>'));
      assert.ok(html.includes(corporateGfx.revision),'exact GFX revision');
      const candidateSha = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || '';
      const expectedSource = /^[a-f0-9]{40}$/.test(candidateSha) ? candidateSha : 'unverified';
      assert.ok(html.includes('data-crc-source-sha="' + expectedSource + '"'),'source marker agrees with build environment');
      assert.match(html,/\/brand\/centauri-primary\.svg/);
      assert.match(html,/From Earth to the stars/);
      assert.match(html,/data-crc-gfx-experience="earth-stars-r4-candidate"/);
      assert.match(html,/Choose your perspective/i);
      assert.match(html,/Explore all five chapters directly/);
      assert.match(html,/Research (?:&amp;|&) development/);
    }
    if (path === '/explore/energy-america') assert.match(html, /CRM/);
    if (path === '/explore/ad-astra') assert.match(html, /intelligence/i);
    if (path === '/explore/mutual-moon') assert.match(html, /privacy/i);
    if (path === '/explore/manufacturing') {
      assert.match(html, /nickel-hydrogen/i);
      assert.match(html, /selenium/i);
      assert.match(html, /Energy America/);
    }
    console.log('PASS ' + path);
  }
  const divisions = await fetch(base + '/divisions');
  assert.equal(divisions.status, 200);
  const divisionsHtml = await divisions.text();
  assert.match(divisionsHtml, /Centauri Renewables Corporation/);
  assert.match(divisionsHtml, /Mutual Moon/);
  assert.match(divisionsHtml, /not yet active/i);
  for (const name of ['CRC-COMMAND','EA Solar','Finance','Legal']) assert.ok(divisionsHtml.includes(name),name);
  const logo = await fetch(base + '/brand/centauri-primary.svg');
  assert.equal(logo.status,200);
  assert.match(logo.headers.get('content-type') || '', /image\/svg\+xml/);
  const { createHash } = await import('node:crypto');
  assert.equal(createHash('sha256').update(Buffer.from(await logo.arrayBuffer())).digest('hex'),corporateGfx.masterLogoSha256);
  for (const path of ['/solutions','/contact']) {
    const response = await fetch(base + path,{signal:AbortSignal.timeout(10000)});
    assert.equal(response.status,200,path);
    assert.match(response.headers.get('x-robots-tag') || '',/noindex/);
    const html = await response.text();
    assert.match(html,/Centauri Renewables Corporation/);
    assert.match(html,/https:\/\/www.ctricorp.com/);
    if(path === '/contact') {
      assert.match(html,/PROPOSED ROUTING/);
      assert.match(html,/No message will be sent/);
    }
  }
  for (const method of ['GET','POST']) {
    const response = await fetch(base + '/api/inquiry',{method,headers: {'Content-Type':'application/json'},body:method==='POST'?'{"divisionId":"corporate","email":"test@example.com"}':undefined});
    assert.equal(response.status,503,'inquiry endpoint '+method);
    assert.match(response.headers.get('x-robots-tag') || '',/noindex/);
    const body=await response.json();
    assert.equal(body.code,'CRC_INTAKE_NOT_AUTHORIZED');
    assert.equal(body.email,undefined);
  }
  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status,200);
  assert.match(await sitemap.text(),/www.ctricorp.com/);
  const robots = await fetch(base + '/robots.txt');
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Disallow: \//);
  for (const path of ['/explore/not-a-real-page', '/explore/__proto__']) {
    assert.equal((await fetch(base + path)).status, 404, path);
  }
  console.log('PASS: all content routes + divisions/solutions/contact, fail-closed intake, sitemap, canonical host and robots');
} finally {
  if (server.pid) {
    try { process.platform === 'win32' ? server.kill('SIGTERM') : process.kill(-server.pid, 'SIGTERM'); } catch {}
  }
}
