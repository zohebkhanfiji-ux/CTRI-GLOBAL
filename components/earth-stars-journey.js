import Link from 'next/link';
const stages = Object.freeze([
  {label:'Earth',href:'/explore/integrated-energy',detail:'Energy systems, resources and sustainable infrastructure.'},
  {label:'Humanity',href:'/explore/ad-astra',detail:'Human-centered intelligence, research and discovery.'},
  {label:'Civilization',href:'/explore/engineering',detail:'Engineering, manufacturing and accountable delivery.'},
  {label:'Other worlds',href:'/explore/frontiers',detail:'Exploration and long-horizon scientific questions.'},
  {label:'Stars',href:'/explore/space',detail:'Future research directions beyond Earth.'},
]);
export default function EarthStarsJourney() {
  return <section className="crc-journey section-pad shell" aria-labelledby="crc-journey-title">
    <p className="eyebrow">CRC ENTERPRISE / RESEARCH AND TECHNOLOGY</p>
    <h2 id="crc-journey-title">From Earth to the stars.</h2>
    <p className="crc-section-lead">A connected vision for energy, intelligence, science and engineering. The journey describes research and technology directions, not a claim of deployed space systems.</p>
    <ol className="crc-journey-grid">{stages.map((stage,index)=><li key={stage.label}><Link href={stage.href}>
      <span className="crc-journey-index">{String(index+1).padStart(2,'0')}</span>
      <h3>{stage.label}</h3><p>{stage.detail}</p><span className="crc-journey-link">Explore <span aria-hidden="true">↗</span></span>
    </Link></li>)}</ol>
  </section>;
}
