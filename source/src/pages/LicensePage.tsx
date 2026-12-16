import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CopyTextButton from '../components/CopyEmailButton';
import CodeBlock from '../components/CodeBlock';
import { LICENSING } from '../lib/pricing';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';

const CHECK_CODE = `import qector_mega as qm

# With a token: raises ConfigError with the reason if it does not verify.
# qm.activate_license("QM4....")

info = qm.license_info()
print(info["tier"], info["valid"], info["features"])`;

const POINTS = {
  en: [
    {
      tag: 'Distribution',
      title: 'Compiled wheels only',
      text: 'No source distribution is published. Every wheel contains its LICENSE file and THIRD_PARTY_NOTICES.txt.',
    },
    {
      tag: 'No key',
      title: 'The core runs without a key',
      text: '35 classes and all 83 functions run locally with no licence key. The bundled copyright notice grants no usage rights: contact the author for the terms that cover your intended use.',
    },
    {
      tag: 'Token',
      title: 'Other capabilities are licensed directly',
      text: 'Commercial use, higher-order qLDPC decoding, belief-matching, streaming, GPU kernels, vendor presets, machine-learning decoders, the servers, the FPGA host and C ABI embedding are licensed by email, as a signed token.',
    },
    {
      tag: 'Open source inside',
      title: 'Third-party components are attributed',
      text: 'Each Linux wheel statically links 301 open-source Rust crates, and each Windows or macOS wheel 203. All are listed in THIRD_PARTY_NOTICES.txt and in the CycloneDX bill of materials.',
    },
  ],
  fr: [
    {
      tag: 'Distribution',
      title: 'Roues compilées uniquement',
      text: 'Aucune distribution source n’est publiée. Chaque roue contient son fichier LICENSE et THIRD_PARTY_NOTICES.txt.',
    },
    {
      tag: 'Sans clé',
      title: 'Le cœur fonctionne sans clé',
      text: '35 classes et les 83 fonctions s’exécutent localement sans clé de licence. L’avis de droit d’auteur fourni ne confère aucun droit d’utilisation : demandez à l’auteur les conditions qui couvrent votre usage.',
    },
    {
      tag: 'Jeton',
      title: 'Les autres capacités sont concédées directement',
      text: 'L’usage commercial, le décodage qLDPC d’ordre élevé, le belief-matching, le flux continu, les noyaux GPU, les préréglages constructeurs, les décodeurs à apprentissage, les serveurs, l’hôte FPGA et l’intégration par ABI C sont concédés par courriel, sous forme de jeton signé.',
    },
    {
      tag: 'Logiciel libre inclus',
      title: 'Les composants tiers sont attribués',
      text: 'Chaque roue Linux lie statiquement 301 crates Rust libres, et chaque roue Windows ou macOS 203. Tous figurent dans THIRD_PARTY_NOTICES.txt et dans la nomenclature CycloneDX.',
    },
  ],
};

/** The licence overview, in English at `/license` and in French at `/fr/license`. */
export default function LicensePage({ fr = false }: { fr?: boolean }) {
  const t = <T,>(en: T, french: T): T => (fr ? french : en);
  const points = fr ? POINTS.fr : POINTS.en;

  return (
    <>
      <PageHero
        narrow
        eyebrow={t('Licence overview', 'Aperçu de la licence')}
        title={t('Proprietary software, licensed directly by its author.', 'Un logiciel propriétaire, concédé directement par son auteur.')}
        lead={t(
          `QECTOR Mega v${MEGA_VERSION} is closed-source software distributed as compiled wheels, with published SHA-256 digests and bills of materials. Commercial, academic, evaluation and OEM licences are handled by email.`,
          `QECTOR Mega v${MEGA_VERSION} est un logiciel à code fermé distribué sous forme de roues compilées, avec empreintes SHA-256 et nomenclatures publiées. Les licences commerciales, académiques, d’évaluation et OEM sont traitées par courriel.`,
        )}
        actions={
          <>
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={15} aria-hidden="true" />
              {t('Email', 'Écrire à')} {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} {...(fr ? { copiedLabel: 'Copié' } : {})} />
            <Link to={fr ? '/license' : '/fr/license'} hrefLang={fr ? 'en' : 'fr'} className="btn-outline text-sm">
              {fr ? 'English version' : 'Version française'}
            </Link>
          </>
        }
        facts={[
          { label: 'SPDX', value: LICENSING.licenseSpdx },
          { label: t('Source code', 'Code source'), value: t('Not published', 'Non publié') },
          { label: t('Token', 'Jeton'), value: t('QM4, verified offline', 'QM4, vérifié hors ligne') },
          { label: t('Telemetry', 'Télémétrie'), value: t('None', 'Aucune') },
        ]}
      />

      <section className="section-feature section-padding" aria-labelledby="license-model">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="license-model"
            index="01"
            eyebrow={t('The model', 'Le modèle')}
            heading={t('Four things to know.', 'Quatre points à connaître.')}
            description={t(
              'This page is a summary. The licence terms you received are what governs your use.',
              'Cette page est un résumé. Ce sont les conditions de licence que vous avez reçues qui régissent votre usage.',
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {points.map((point) => (
              <div key={point.title} className="concept">
                <span className="concept__name">{point.tag}</span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="license-offline">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="license-offline"
            index="02"
            eyebrow={t('Verification', 'Vérification')}
            heading={t('No licence server, no telemetry.', 'Aucun serveur de licence, aucune télémétrie.')}
            description={t(
              'A token is verified offline, inside the compiled core, with Ed25519. The key is read from the first of these sources that is set.',
              'Un jeton est vérifié hors ligne, dans le cœur compilé, avec Ed25519. La clé est lue à la première de ces sources qui est définie.',
            )}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ol className="sources">
              {LICENSING.keyResolutionOrder.map((source, index) => (
                <li key={source}>
                  <span className="sources__n">{index + 1}</span>
                  <div>
                    <code>{source}</code>
                  </div>
                </li>
              ))}
            </ol>
            <CodeBlock code={CHECK_CODE} language="python" filename="check_licence.py" />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={fr ? '/fr/pricing' : '/pricing'} className="btn-outline text-sm">
              {t('Capabilities and how to request a licence', 'Capacités et demande de licence')}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to={fr ? '/fr/license-agreement' : '/license-agreement'} className="btn-outline text-sm">
              {t('Commercial licence agreement', 'Contrat de licence commerciale')}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="license-v3">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="license-v3"
            index="03"
            eyebrow={t('Legacy · archived', 'Ancienne gamme · archive')}
            heading={t('Terms of QECTOR Decoder v3.', 'Conditions de QECTOR Decoder v3.')}
          />
          <div className="limits max-w-4xl">
            <h3>qector-decoder-v3 1.0.x</h3>
            <ul>
              <li>
                {t('Non-commercial use: distributed under the', 'Usage non commercial : distribué sous la licence')}{' '}
                <a href="https://polyformproject.org/licenses/noncommercial/1.0.0" target="_blank" rel="noopener noreferrer" className="link-accent">
                  PolyForm Noncommercial 1.0.0
                </a>
                {t(' licence.', '.')}
              </li>
              <li>
                {t(
                  'Commercial licences: governed by Version 2026-11, effective 6 November 2026, with offline v2. tokens stored in ~/.qector/license.key.',
                  'Licences commerciales : régies par la Version 2026-11, en vigueur le 6 novembre 2026, avec des jetons v2. hors ligne enregistrés dans ~/.qector/license.key.',
                )}
              </li>
              <li>
                {t(
                  'Existing paid v3 licences remain valid under the terms in force on their purchase date.',
                  'Les licences v3 payantes existantes restent valides selon les conditions en vigueur à leur date d’achat.',
                )}
              </li>
              <li>
                {t('For a reissued token, a renewal or a move to version 5, write to', 'Pour une réémission de jeton, un renouvellement ou un passage à la version 5, écrivez à')}{' '}
                <a href={MEGA_LINKS.mailto} className="link-accent">
                  {MEGA_LINKS.email}
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
