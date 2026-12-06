import Link from 'next/link';
import { sharedEnterpriseCoverage } from '../lib/enterprise-public-coverage.mjs';
export default function EnterpriseCoverage() {
  return <section className="section-pad shell crc-enterprise-coverage" aria-labelledby="crc-shared-title">
    <p className="eyebrow">ENTERPRISE GOVERNANCE &amp; SHARED CAPABILITIES</p>
    <h2 id="crc-shared-title">One enterprise. Accountable scope.</h2>
    <p className="crc-section-lead">These registered operating and shared-service units complement the nine public division profiles. Registration does not establish a separate legal entity, regulated authorization or live customer service.</p>
    <div className="crc-coverage-grid">{sharedEnterpriseCoverage.map(unit=><article key={unit.id}>
      <h3>{unit.name}</h3><p>{unit.description}</p>
      {unit.href && <Link className="text-link" href={unit.href}>Explore manufacturing <span aria-hidden="true">↗</span></Link>}
    </article>)}</div>
  </section>;
}
