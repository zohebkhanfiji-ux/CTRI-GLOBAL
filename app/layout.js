import './globals.css';
import './corporate-brand.css';
import './corporate-gfx.css';
import CorporateMasterLogo from '../components/corporate-master-logo';
import { corporateGfx } from '../lib/corporate-gfx-contract.mjs';
import Link from 'next/link';
import SiteHeader from '../components/site-header';
import { corporateIdentity } from '../lib/corporate-identity.mjs';
import { getCorporateSchema } from '../lib/seo-contracts.mjs';

export const metadata = {
  metadataBase: new URL(corporateIdentity.siteUrl),
  title: corporateIdentity.name,
  applicationName: corporateIdentity.name,
  description: corporateIdentity.description,
  alternates: { canonical: '/' },
  robots: { index: false, follow: false },
  openGraph: {
    title: corporateIdentity.name,
    siteName: corporateIdentity.name,
    description: corporateIdentity.description,
    url: corporateIdentity.siteUrl,
    type: 'website',
  },
  twitter: { card: 'summary', title: corporateIdentity.name, description: corporateIdentity.description },
};

// Public provenance marker only; independent acceptance requires provider corroboration.
const candidateSha = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || '';
const sourceSha = /^[a-f0-9]{40}$/.test(candidateSha) ? candidateSha : 'unverified';

export default function RootLayout({ children }) {
  return <html lang="en"><body data-crc-gfx-release={corporateGfx.revision} data-crc-source-sha={sourceSha}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getCorporateSchema()).replaceAll('<', '\\u003c') }} /><a className="skip-link" href="#main">Skip to content</a><SiteHeader />{children}<footer className="site-footer"><div className="shell footer-top"><div><Link className="footer-brand corporate-footer-brand" href="/" aria-label={corporateIdentity.name}><CorporateMasterLogo /></Link><p className="crc-legal-name">{corporateIdentity.name}</p><p>The main company governing the group. Centauri Labs leads research and development across all operations.</p></div><div><strong>Explore</strong><Link href="/explore/company">Company</Link><Link href="/divisions">Business divisions</Link><Link href="/solutions">Solutions</Link><Link href="/explore/centauri-labs">Centauri Labs R&amp;D</Link><Link href="/explore/manufacturing">Energy America manufacturing</Link><Link href="/explore/integrated-energy">Energy and infrastructure</Link></div><div><strong>Connect</strong><Link href="/contact">Inquiry pathways</Link><Link href="/explore/connect">Editorial contact</Link><a href="https://www.centauri-renewables.com/" target="_blank" rel="noopener noreferrer">Centauri energy platform ↗</a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} {corporateIdentity.name}</span><span>Visual concepts illustrate ideas; they do not document operational sites, delivered projects or partnerships.</span></div></footer></body></html>;
}
