import { ArrowRight, Check, X } from 'lucide-react';

interface Step {
  name: string;
  nameFr: string;
  text: string;
  textFr: string;
  /** Typed errors this step can raise. */
  errors?: string[];
}

// The decode path of the white paper (Figure 1, p. 6) and its typed failures (Table 1, p. 7).
const STEPS: Step[] = [
  {
    name: 'Syndrome in',
    nameFr: 'Syndrome en entrée',
    text: 'You pass the measured check outcomes as a uint8 NumPy array, one entry per check.',
    textFr: 'Vous passez les résultats des contrôles dans un tableau NumPy uint8, une valeur par contrôle.',
  },
  {
    name: 'Validate',
    nameFr: 'Validation',
    text: 'Length and values are checked before any work starts. A wrong length or a non-binary byte stops here.',
    textFr: 'La longueur et les valeurs sont contrôlées avant tout calcul. Une longueur fausse ou un octet non binaire arrête ici.',
    errors: ['LengthMismatchError', 'ConfigError'],
  },
  {
    name: 'Decode',
    nameFr: 'Décodage',
    text: 'The decoder kernel runs on the CPU, with SIMD, or on a GPU. It can run out of time, budget or search space.',
    textFr: 'Le noyau du décodeur s’exécute sur le processeur, en SIMD ou sur une carte graphique. Il peut épuiser son temps, son budget ou sa recherche.',
    errors: ['TimeoutError', 'CancelledError', 'ResourceExhaustedError', 'SearchExhaustedError'],
  },
  {
    name: 'Unverified buffer',
    nameFr: 'Tampon non vérifié',
    text: 'The kernel writes its proposal into a buffer. Nothing outside the engine can read it yet.',
    textFr: 'Le noyau écrit sa proposition dans un tampon. Rien à l’extérieur du moteur ne peut encore le lire.',
  },
  {
    name: 'Gate',
    nameFr: 'Porte de contrôle',
    text: 'One gate computes the residual H·c ⊕ s. Only a zero residual becomes a Correction.',
    textFr: 'Une seule porte calcule le résidu H·c ⊕ s. Seul un résidu nul devient une correction.',
    errors: ['UnreachableError'],
  },
];

/**
 * The path every decode call takes, from the syndrome to a checked correction
 * or a typed error. Plain HTML so the names can be selected and searched.
 */
export default function DecodePath({ fr = false }: { fr?: boolean }) {
  return (
    <div className="path">
      <ol className="path__steps">
        {STEPS.map((step, index) => (
          <li key={step.name} className="path__step">
            <span className="path__n" aria-hidden="true">
              {index + 1}
            </span>
            <h3>{fr ? step.nameFr : step.name}</h3>
            <p>{fr ? step.textFr : step.text}</p>
            {step.errors && (
              <ul className="path__errors" aria-label={fr ? 'Erreurs possibles à cette étape' : 'Errors this step can raise'}>
                {step.errors.map((error) => (
                  <li key={error}>
                    <code>{error}</code>
                  </li>
                ))}
              </ul>
            )}
            {index < STEPS.length - 1 && <ArrowRight className="path__arrow" size={18} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="path__outcomes">
        <div className="path__outcome path__outcome--ok">
          <Check size={18} aria-hidden="true" />
          <div>
            <strong>{fr ? 'Résidu nul : une correction' : 'Residual is zero: a Correction'}</strong>
            <p>
              {fr
                ? 'Elle reproduit le syndrome que vous avez mesuré, pour chaque décodeur, sur processeur comme sur carte graphique.'
                : 'It reproduces the syndrome you measured, for every decoder, on the CPU and on the GPU.'}
            </p>
          </div>
        </div>
        <div className="path__outcome path__outcome--err">
          <X size={18} aria-hidden="true" />
          <div>
            <strong>{fr ? 'Tout autre cas : une erreur typée' : 'Anything else: a typed error'}</strong>
            <p>
              {fr ? (
                <>
                  Une sous-classe de <code>NativeError</code>, elle-même une <code>ValueError</code>. Trois
                  classes documentées signalent plutôt l’échec par un indicateur.
                </>
              ) : (
                <>
                  A subclass of <code>NativeError</code>, itself a <code>ValueError</code>. Three documented
                  classes report the failure with a flag instead.
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
