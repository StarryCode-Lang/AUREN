import type { Lang } from "@/lib/i18n";
import type { JourneyPlan } from "@/lib/journey";
import { getJourneyCopy, journeyLabel } from "@/components/journey/journey-copy";
import styles from "@/components/journey/journey.module.css";

export function HandoverLedger({ plan, lang }: { plan: JourneyPlan; lang: Lang }) {
  const copy = getJourneyCopy(lang);
  return (
    <section className={styles.documentSection} aria-labelledby="handover-ledger-title">
      <p className={styles.eyebrow}>{copy.handovers}</p>
      <h3 className={styles.sectionHeading} id="handover-ledger-title">
        {plan.handovers.length} {lang === "zh" ? "次概念责任交接" : "conceptual responsibility handovers"}
      </h3>
      <ol className={styles.ledger}>
        {plan.handovers.map((handover, index) => (
          <li className={styles.ledgerEntry} key={handover.handoverId} data-handover-id={handover.handoverId}>
            <div>
              <span className={styles.meta}>{String(index + 1).padStart(2, "0")} · {journeyLabel(handover.stageId, lang)}</span>
              <h4>{journeyLabel(handover.fromServiceId, lang)} → {journeyLabel(handover.toServiceId, lang)}</h4>
            </div>
            <div className={styles.ledgerGrid}>
              <div><span className={styles.ledgerLabel}>{copy.node}</span><p>{journeyLabel(handover.atNodeId, lang)}</p></div>
              <div><span className={styles.ledgerLabel}>{copy.inputs} → {copy.outputs}</span><p>{handover.inputIds.map((id) => journeyLabel(id, lang)).join(", ")} → {handover.outputIds.map((id) => journeyLabel(id, lang)).join(", ")}</p></div>
              <div><span className={styles.ledgerLabel}>{copy.responsibility}</span><p>{journeyLabel(handover.responsibilityChangeId, lang)}</p></div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
