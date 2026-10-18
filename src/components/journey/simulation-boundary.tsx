import type { Lang } from "@/lib/i18n";
import { getJourneyCopy } from "@/components/journey/journey-copy";
import styles from "@/components/journey/journey.module.css";

export function SimulationBoundary({
  lang,
  checked,
  onChange,
  errorMessage,
}: {
  lang: Lang;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  errorMessage?: string | null;
}) {
  const copy = getJourneyCopy(lang);
  return (
    <section className={styles.boundary} aria-labelledby="journey-boundary-title">
      <div>
        <span className={styles.marker}>{copy.simulated}</span>
        <p className={styles.eyebrow}>{copy.localDevice}</p>
      </div>
      <div>
        <h3 id="journey-boundary-title">{copy.boundaryTitle}</h3>
        <p>{copy.boundaryBody}</p>
        {onChange ? (
          <label className={styles.confirmation}>
            <input
              type="checkbox"
              checked={checked ?? false}
              onChange={(event) => onChange(event.target.checked)}
              aria-invalid={errorMessage ? true : undefined}
              aria-describedby={errorMessage ? "journey-boundary-error" : undefined}
            />
            <span>{copy.boundaryCheck}</span>
          </label>
        ) : null}
        {errorMessage ? <p className={styles.fieldError} id="journey-boundary-error" role="alert">{errorMessage}</p> : null}
      </div>
    </section>
  );
}
