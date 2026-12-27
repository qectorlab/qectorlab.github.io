import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { FileCode2, GitFork, Radio, Waypoints, type LucideIcon } from 'lucide-react';
import CodeBlock from './CodeBlock';

interface Text {
  question: string;
  decoder: string;
  what: string;
  guarantee: string;
  measured: string;
  licence: string;
}

interface Choice {
  id: string;
  icon: LucideIcon;
  /** `core` runs with no key; `token` needs a licence capability. */
  tier: 'core' | 'token';
  code: string;
  filename: string;
  en: Text;
  fr: Text;
}

/*
 * "The first decoder to try" of the white paper (Figure 6, p. 15), with the
 * guarantee of each family (Table 7, p. 24) and its headline measurement.
 * The first, third and fourth snippets use the calls of the tutorial, which
 * ran against qector-mega 5.0.0. The streaming one is the manual's example
 * (section 8); it needs a licence and was not executed there either.
 */
const CHOICES: Choice[] = [
  {
    id: 'dem',
    icon: FileCode2,
    tier: 'core',
    filename: 'from_stim_dem.py',
    code: `dec = qm.DemDecoder.from_dem_str(
    str(dem), method="sparse_blossom", enable_correlations=True
)
predictions = dec.decode_batch_to_observables(detectors)`,
    en: {
      question: 'A Stim detector error model',
      decoder: 'DemDecoder',
      what: 'Reads the model text that Stim prints and returns predicted observables. A graph-like model goes to matching and a model with hyperedges goes to BP-OSD. With correlations on, a second matching pass reweights the edges that share a mechanism with the first answer.',
      guarantee: 'Exact matching in each pass.',
      measured:
        'Out of 100,000 shots at p = 0.5 %, correlated matching failed 59 at d = 15 and 7 at d = 21, against 308 and 108 for plain matching. It is statistically tied with PyMatching’s correlated mode from d = 5.',
      licence: 'Core, no key',
    },
    fr: {
      question: 'Un modèle d’erreurs de détecteurs Stim',
      decoder: 'DemDecoder',
      what: 'Lit le texte du modèle produit par Stim et renvoie les observables prédits. Un modèle en graphe va à l’appariement, un modèle avec hyperarêtes va à BP-OSD. Avec les corrélations, une seconde passe d’appariement repondère les arêtes qui partagent un mécanisme avec la première réponse.',
      guarantee: 'Appariement exact à chaque passe.',
      measured:
        'Sur 100 000 tirs à p = 0,5 %, l’appariement corrélé en échoue 59 à d = 15 et 7 à d = 21, contre 308 et 108 pour l’appariement simple. Il fait jeu égal avec le mode corrélé de PyMatching à partir de d = 5.',
      licence: 'Cœur, sans clé',
    },
  },
  {
    id: 'graph',
    icon: Waypoints,
    tier: 'core',
    filename: 'graph_like.py',
    code: `dec = qm.SparseBlossomDecoder(checks, n_qubits)
correction = dec.decode(syndrome)  # uint8 array in, array out`,
    en: {
      question: 'A check matrix where every bit is in at most two checks',
      decoder: 'SparseBlossomDecoder',
      what: 'Exact minimum-weight matching that never builds the complete defect graph. It is the default matcher of the library. Union-Find is the alternative when speed matters more than accuracy, on code-capacity problems.',
      guarantee: 'Minimum weight, proved.',
      measured:
        'Fails exactly the shots PyMatching 2.4.0 fails at 98 circuit-noise points, d = 3 to 99. Median latency is 1.08 to 8.94 times lower (median 1.58).',
      licence: 'Core, no key',
    },
    fr: {
      question: 'Une matrice où chaque bit touche au plus deux contrôles',
      decoder: 'SparseBlossomDecoder',
      what: 'Appariement exact de poids minimal, sans jamais construire le graphe complet des défauts. C’est l’apparieur par défaut de la bibliothèque. Union-Find est l’autre option quand la vitesse compte plus que la précision, sur les problèmes à bruit de capacité de code.',
      guarantee: 'Poids minimal, démontré.',
      measured:
        'Échoue exactement sur les mêmes tirs que PyMatching 2.4.0 en 98 points de bruit de circuit, d = 3 à 99. La latence médiane est 1,08 à 8,94 fois plus basse (médiane 1,58).',
      licence: 'Cœur, sans clé',
    },
  },
  {
    id: 'hyper',
    icon: GitFork,
    tier: 'core',
    filename: 'qldpc.py',
    code: `dec = qm.BPOSDDecoder(
    checks, n_qubits=n_qubits, error_rate=0.02,
    osd_order=4, osd_method="osd_cs",
)
correction = dec.decode(syndrome)`,
    en: {
      question: 'Anything else: qLDPC codes, hyperedges',
      decoder: 'BPOSDDecoder or BpLsdDecoder',
      what: 'Belief propagation, followed by a stage that always returns a faithful correction. OSD solves the whole matrix from the bits BP trusts least. LSD solves each group of defects on its own, which suits low error rates, where the groups are small and well separated.',
      guarantee: 'Complete: always answers a reachable syndrome, proved.',
      measured:
        'Fails fewer shots than ldpc 2.4.1 in 12 of 12 paired comparisons on the [[144, 12, 12]] gross code, on the same shots with the same settings.',
      licence: 'Core up to order 4; orders 5 to 8 need a token',
    },
    fr: {
      question: 'Tout le reste : codes qLDPC, hyperarêtes',
      decoder: 'BPOSDDecoder ou BpLsdDecoder',
      what: 'Propagation de croyances, suivie d’une étape qui renvoie toujours une correction fidèle. OSD résout toute la matrice à partir des bits les moins fiables selon BP. LSD résout chaque groupe de défauts séparément, ce qui convient aux faibles taux d’erreur, où les groupes sont petits et bien séparés.',
      guarantee: 'Complet : répond toujours à un syndrome atteignable, démontré.',
      measured:
        'Échoue moins souvent que ldpc 2.4.1 dans 12 comparaisons appariées sur 12 sur le code « gross » [[144, 12, 12]], sur les mêmes tirs et avec les mêmes réglages.',
      licence: 'Cœur jusqu’à l’ordre 4 ; ordres 5 à 8 avec jeton',
    },
  },
  {
    id: 'stream',
    icon: Radio,
    tier: 'token',
    filename: 'streaming.py',
    code: `stream = qm.StreamingDecoder(
    checks, n_qubits=n, window=5, p_data=0.01, p_meas=0.01
)
for round_syndrome in rounds:          # uint8, one byte per check
    committed = stream.push_round(round_syndrome)
stream.finish()                        # last round: perfect readout
total = stream.committed_correction()`,
    en: {
      question: 'Syndrome rounds that arrive one at a time',
      decoder: 'StreamingDecoder',
      what: 'Decodes a sliding window of rounds, commits the part of the correction that lies in the first rounds, and carries the defects at the cut into the next window. SlidingWindowDecoder gives the same outputs from a stored history.',
      guarantee: 'None beyond faithfulness.',
      measured:
        'On toric codes (L = 5 and 7) under phenomenological noise, windowed decoding differs from full space-time matching by −6 to +13 failures per 10,000 shots.',
      licence: 'Needs the streaming_realtime capability',
    },
    fr: {
      question: 'Des rondes de syndrome qui arrivent une à une',
      decoder: 'StreamingDecoder',
      what: 'Décode une fenêtre glissante de rondes, valide la partie de la correction située dans les premières rondes et reporte les défauts de la coupure dans la fenêtre suivante. SlidingWindowDecoder donne les mêmes sorties à partir d’un historique enregistré.',
      guarantee: 'Aucune au-delà de la fidélité.',
      measured:
        'Sur des codes toriques (L = 5 et 7) sous bruit phénoménologique, le décodage par fenêtre s’écarte de l’appariement espace-temps complet de −6 à +13 échecs pour 10 000 tirs.',
      licence: 'Demande la capacité streaming_realtime',
    },
  },
];

/**
 * "What are you decoding?" Four inputs, each with the decoder to try first,
 * what is proved about it, what was measured, and the call to make.
 */
export default function DecoderChooser({ fr = false }: { fr?: boolean }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % CHOICES.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + CHOICES.length) % CHOICES.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = CHOICES.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const choice = CHOICES[active];
  const text = fr ? choice.fr : choice.en;

  return (
    <div className="chooser">
      <div
        className="chooser__tabs"
        role="tablist"
        aria-orientation="vertical"
        aria-label={fr ? 'Ce que vous décodez' : 'What you are decoding'}
      >
        {CHOICES.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={index === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{(fr ? item.fr : item.en).question}</span>
            </button>
          );
        })}
      </div>

      <div
        className="chooser__panel"
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${choice.id}`}
        tabIndex={0}
      >
        <div className="chooser__head">
          <p className="chooser__try">{fr ? 'À essayer en premier' : 'Try first'}</p>
          <h3>
            <code>{text.decoder}</code>
          </h3>
          <span className={choice.tier === 'core' ? 'badge-v5' : 'badge-legacy'}>{text.licence}</span>
        </div>
        <p className="chooser__what">{text.what}</p>
        <dl className="chooser__facts">
          <div>
            <dt>{fr ? 'Garantie' : 'Guarantee'}</dt>
            <dd>{text.guarantee}</dd>
          </div>
          <div>
            <dt>{fr ? 'Mesuré' : 'Measured'}</dt>
            <dd>{text.measured}</dd>
          </div>
        </dl>
        <CodeBlock code={choice.code} language="python" filename={choice.filename} />
      </div>
    </div>
  );
}
