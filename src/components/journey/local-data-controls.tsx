import type { Lang } from "@/lib/i18n";
import { getJourneyCopy } from "@/components/journey/journey-copy";
import styles from "@/components/journey/journey.module.css";

export function LocalDataControls({
  lang,
  disabled,
  onExport,
  onClear,
}: {
  lang: Lang;
  disabled: boolean;
  onExport: () => void;
  onClear: () => void;
}) {
  const copy = getJourneyCopy(lang);
  return (
    <section className={styles.dataControls} aria-labelledby="local-data-controls-title">
      <p className={styles.eyebrow}>{copy.localDevice}</p>
      <h2 id="local-data-controls-title">{copy.dataControls}</h2>
      <p>{copy.noAccount}</p>
      <div className={styles.actions}>
        <button className={styles.primary} type="button" onClick={onExport} disabled={disabled} data-testid="export-journeys">{copy.export}</button>
        <button className={styles.danger} type="button" onClick={onClear} disabled={disabled} data-testid="clear-journeys">{copy.clear}</button>
      </div>
      <section className={styles.documentSection} aria-labelledby="not-stored-title">
        <p className={styles.eyebrow}>{copy.whatNotStored}</p>
        <h3 className={styles.sectionHeading} id="not-stored-title">{lang === "zh" ? "没有账户或服务器副本" : "No account or server copy"}</h3>
        <p className={styles.body}>{copy.whatNotStoredBody}</p>
      </section>
    </section>
  );
}
