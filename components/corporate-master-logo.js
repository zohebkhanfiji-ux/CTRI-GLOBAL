import { corporateGfx } from '../lib/corporate-gfx-contract.mjs';

/** The link supplies the accessible company name. The unaltered master artwork is decorative inside it. */
export default function CorporateMasterLogo() {
  return <img className="crc-master-logo" src={corporateGfx.masterLogo} width={224} height={82} alt="" decoding="async" />;
}
