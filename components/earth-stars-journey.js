'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { journeyStages } from '../lib/earth-stars-experience.mjs';

function OrbitScene({ selected, accent }) {
  const nodes = [[94,263],[207,205],[320,174],[433,105],[546,57]];
  return <svg className="crc-gfx-orbit" viewBox="0 0 640 320" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="crc-orbit-line"><stop stopColor="#8ED8E1"/><stop offset="1" stopColor="#F79421"/></linearGradient>
      <radialGradient id="crc-orbit-glow"><stop stopColor={accent} stopOpacity=".35"/><stop offset="1" stopColor={accent} stopOpacity="0"/></radialGradient>
    </defs>
    <g fill="none" stroke="#A7C7E8" strokeOpacity=".28">
      <ellipse cx="320" cy="160" rx="278" ry="117" transform="rotate(-17 320 160)"/>
      <ellipse cx="320" cy="160" rx="235" ry="82" transform="rotate(-17 320 160)"/>
      <ellipse cx="320" cy="160" rx="192" ry="49" transform="rotate(-17 320 160)"/>
      <path d="M32 160H608M320 24V296" strokeDasharray="3 8"/>
    </g>
    <path d="M94 263Q150 225 207 205T320 174T433 105T546 57" fill="none" stroke="url(#crc-orbit-line)" strokeWidth="2"/>
    {nodes.map(([x,y],i)=><g key={i} className={i===selected?'crc-orbit-active':''}>
      {i===selected&&<><circle cx={x} cy={y} r="43" fill="url(#crc-orbit-glow)"/><circle cx={x} cy={y} r="21" fill="none" stroke={accent} strokeWidth="1.5"/></>}
      <circle cx={x} cy={y} r={i===selected?9:5} fill={i===selected?accent:'#C4D4E6'} stroke="#07172B" strokeWidth="2"/>
    </g>)}
  </svg>;
}

export default function EarthStarsJourney() {
  const [selected,setSelected] = useState(0);
  const stage = journeyStages[selected];
  return <section className="crc-journey section-pad shell" aria-labelledby="crc-journey-title" data-crc-gfx-experience="earth-stars-r3">
    <p className="eyebrow">CRC ENTERPRISE / RESEARCH AND TECHNOLOGY</p>
    <h2 id="crc-journey-title">From Earth to the stars.</h2>
    <p className="crc-section-lead">A connected vision for energy, intelligence, science and engineering. Select a chapter to explore the research directions, not a claim of deployed space systems.</p>
    <div className="crc-gfx-experience">
      <div className="crc-gfx-scene" style={{'--scene-accent':stage.accent}}>
        <Image key={stage.id} className="crc-gfx-scene-image" src={stage.image} alt="" fill sizes="(max-width: 720px) 100vw, 60vw"/>
        <div className="crc-gfx-scene-shade" aria-hidden="true"/>
        <OrbitScene selected={selected} accent={stage.accent}/>
        <div className="crc-gfx-scene-meta"><span>CRC / EXPLORATION</span><span>{String(selected+1).padStart(2,'0')} / 05</span></div>
        <div className="crc-gfx-scene-label" aria-hidden="true">{stage.caption}</div>
        <p className="crc-gfx-disclosure">Conceptual visualization · not a project photograph or simulation.</p>
      </div>
      <div className="crc-gfx-console">
        <p className="crc-gfx-kicker">CHOOSE YOUR PERSPECTIVE</p>
        <div className="crc-gfx-controls" role="group" aria-label="Earth-to-stars chapters">
          {journeyStages.map((item,i)=><button key={item.id} type="button" aria-pressed={selected===i} aria-controls="crc-gfx-stage-detail" onClick={()=>setSelected(i)}>
            <span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span>{item.label}</span><span aria-hidden="true">{selected===i?'●':'○'}</span>
          </button>)}
        </div>
        <div id="crc-gfx-stage-detail" className="crc-gfx-stage-detail" aria-live="polite">
          <h3>{stage.label}</h3><p>{stage.detail}</p>
          <Link href={stage.href} className="crc-gfx-explore">Explore {stage.label.toLowerCase()} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
    <p className="crc-gfx-directory-label">Explore all five chapters directly</p>
    <ol className="crc-journey-grid">{journeyStages.map((item,index)=><li key={item.id}><Link href={item.href}>
      <span className="crc-journey-index">{String(index+1).padStart(2,'0')}</span>
      <h3>{item.label}</h3><p>{item.detail}</p><span className="crc-journey-link">Explore <span aria-hidden="true">↗</span></span>
    </Link></li>)}</ol>
  </section>;
}
