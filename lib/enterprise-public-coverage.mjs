/** Registered unit mapping for corporate presentation; not a legal-entity register or live-service claim. */
import { publicEnterprisePortfolio } from './public-enterprise-portfolio.mjs';
export const sharedEnterpriseCoverage = Object.freeze([
  Object.freeze({id:'crc-command',name:'CRC-COMMAND',description:'Enterprise governance and operating coordination. Internal controls and systems are not public services.'}),
  Object.freeze({id:'ea-solar',name:'EA Solar',description:'Solar-related scope within the Energy America family. Product availability remains subject to acceptance.',href:'/explore/manufacturing'}),
  Object.freeze({id:'finance',name:'Finance',description:'Corporate financial oversight and capital planning; no public financial service is represented.'}),
  Object.freeze({id:'legal',name:'Legal',description:'Corporate legal, regulatory and governance oversight; internal systems remain protected.'}),
]);
export const enterprisePublicCoverage = Object.freeze([
  ...publicEnterprisePortfolio.map(unit=>Object.freeze({id:unit.id,name:unit.name,href:'/explore/'+unit.id})),
  ...sharedEnterpriseCoverage,
]);
