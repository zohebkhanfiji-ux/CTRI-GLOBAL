/** Public portfolio only: does not provision services, publish internal systems or approve release. */
import { divisionOperatingChains } from './division-operating-chains.mjs';
const existing = id => divisionOperatingChains.find(unit => unit.id === id);
const info = (id,name,publicSummary,image,website=null) => Object.freeze({id,name,publicSummary,image,website,pipeline:null});
export const publicEnterprisePortfolio = Object.freeze([
  info('ctri-global','CTRI Global','Global infrastructure coordination and corporate development.','/images/integrated-system.webp','ctriglobal.com'),
  existing('ad-astra'),
  existing('energy-america'),
  info('ea-volt','EA-VOLT','Energy and infrastructure engineering and operations, distinct from manufacturing.','/images/storage.webp','eavolt.com'),
  info('ganymede-utilities','Ganymede Utilities','The engineering, procurement and construction division of Centauri Renewables Corporation.','/images/integrated-system.webp','ganymede.gs'),
  info('centauri-labs','Centauri Labs','Group-wide research, engineering development and technical validation.','/images/integrated-system.webp'),
  info('centauri-bio-science','Centauri Bio Science','Bioscience research and regulated supply-chain development; no unverified approvals implied.','/images/integrated-system.webp'),
  existing('mutual-moon'),
  info('crc-escrow','CRC Escrow','Emerging financial transaction-services initiative; no live escrow service is represented.','/images/integrated-system.webp'),
  info('crc-gaming','CRC Gaming','Emerging digital entertainment initiative; regulated offerings require applicable authorization.','/images/space.webp'),
]);
