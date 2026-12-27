import Link from 'next/link';
import { COPYRIGHT_YEAR, LEGAL_ENTITY, CONTACT_EMAIL } from '@/app/lib/site';

/**
 * The ONE footer. The entity is BankForge.ai LLC, which D-TW-11 (bf34ac8e) rules correct per
 * the EIN. No "d/b/a" line is rendered, because no fictitious-name filing is established.
 */
export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cols">
          <p>
            We flag observations for compliance counsel. We do not decide whether a rule was broken, and nothing here is
            legal advice.
          </p>
          <nav aria-label="More pages">
            <Link href="/rias/compliance">Simple Review</Link>
            <Link href="/rias/edge-site">Edge Site</Link>
            <Link href="/academy">Academy</Link>
            <Link href="/insights">Insights</Link>
          </nav>
          <div className="foot-legal">
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <span>&copy; {COPYRIGHT_YEAR} {LEGAL_ENTITY}</span>
          </div>
        </div>
        <p className="foot-credit">Stone photograph by David Arnado (CC0).</p>
      </div>
    </footer>
  );
}
