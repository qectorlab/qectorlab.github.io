import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEGA_INSTALL_SPEC, MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import CopyTextButton from './CopyEmailButton';

export default function ReleaseHero({ fr = false }: { fr?: boolean }) {
  return (
    <section className="release-hero section-padding">
      <div className="release-stage">
        <div className="release-copy">
          <Link to="/changelog" className="release-tag">
            <i aria-hidden="true" /> {fr ? 'Version' : 'Release'} v{MEGA_VERSION} <span>/</span>
            {fr ? '15 déc. 2026' : '15 Dec 2026'} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <h1 aria-label={`QECTOR Mega v${MEGA_VERSION}`}>QECTOR <em>Mega</em></h1>
          <h2>{fr ? 'Décodage quantique en Python' : 'Quantum error correction for Python'}</h2>
          <p>{fr
            ? 'Décodez des codes de surface et des codes qLDPC avec un moteur Rust. Avant de renvoyer une correction, le moteur vérifie qu’elle reproduit le syndrome mesuré.'
            : 'Decode surface codes and qLDPC codes with a Rust engine that checks each correction against the measured syndrome.'}</p>
          <div className="release-actions">
            <a className="btn-cyan" href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer">
              <Download size={17} aria-hidden="true" />
              {fr ? `Télécharger v${MEGA_VERSION}` : `Get v${MEGA_VERSION} Wheels`}
            </a>
            <a className="btn-outline" href={MEGA_LINKS.licensingMailto}>
              <Mail size={17} aria-hidden="true" />
              {fr ? 'Licence commerciale' : 'Commercial Licensing'}
            </a>
          </div>
          <div className="release-tools">
            <CopyTextButton text={`pip install ${MEGA_INSTALL_SPEC}`} copiedLabel={fr ? 'Copié' : 'Copied'} />
            <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer">
              {fr ? 'Livre blanc Zenodo' : 'Zenodo White Paper'} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="release-art" aria-hidden="true">
          <img src="/images/lattice.webp" width="1024" height="1024" fetchPriority="high" alt="" />
        </div>
      </div>
    </section>
  );
}
