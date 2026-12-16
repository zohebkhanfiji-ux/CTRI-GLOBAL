'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import CinematicScene from './cinematic-scene';
import { journeyStages } from '../lib/earth-stars-experience.mjs';

export default function EarthStarsJourney() {
  const [selected,setSelected] = useState(0);
  const stage = journeyStages[selected];
  const [playing,setPlaying] = useState(false);
  return <section className="crc-journey section-pad shell" aria-labelledby="crc-journey-title" data-crc-gfx-experience="earth-stars-r4-candidate">
    <p className="eyebrow">CRC ENTERPRISE / RESEARCH AND TECHNOLOGY</p>
    <h2 id="crc-journey-title">From Earth to the stars.</h2>
    <p className="crc-section-lead">A connected vision for energy, intelligence, science and engineering. Select a chapter to explore the research directions, not a claim of deployed space systems.</p>
    <div className="crc-gfx-experience">
      <div className="crc-gfx-scene" style={{'--scene-accent':stage.accent}}>
        <Image key={stage.id} className="crc-gfx-scene-image" src={stage.image} alt="" fill sizes="(max-width: 720px) 100vw, 60vw"/>
        <div className="crc-gfx-scene-shade" aria-hidden="true"/>
        <CinematicScene stage={selected} playing={playing} />
        <div className="crc-gfx-scene-meta"><span>CRC / EXPLORATION</span><span>{String(selected+1).padStart(2,'0')} / 05</span></div>
        <div className="crc-gfx-scene-label" aria-hidden="true">{stage.caption}</div>
        <p className="crc-gfx-disclosure">Conceptual procedural 3D visualization · not a project photograph or scientific simulation.</p>
      </div>
      <div className="crc-gfx-console">
        <p className="crc-gfx-kicker">CHOOSE YOUR PERSPECTIVE</p>
        <button className="crc-cinematic-play" type="button" aria-pressed={playing} onClick={()=>setPlaying(v=>!v)}>{playing?'Pause 3D motion':'Play 3D motion'}</button>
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
