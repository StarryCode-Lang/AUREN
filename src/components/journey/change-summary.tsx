import type { Lang } from "@/lib/i18n";
import type { JourneyPlan } from "@/lib/journey";
import { getJourneyCopy, journeyLabel } from "@/components/journey/journey-copy";
import styles from "@/components/journey/journey.module.css";

export function ChangeSummary({ plan, lang }: { plan: JourneyPlan; lang: Lang }) {
  const copy = getJourneyCopy(lang);
  return (
    <section className={styles.documentSection} aria-labelledby="journey-change-title">
      <p className={styles.eyebrow}>{copy.planChanges}</p>
      <h3 className={styles.sectionHeading} id="journey-change-title">{journeyLabel(plan.profileId, lang)}</h3>
      <ol className={styles.changeList}>
        {plan.changeSummary.map((change) => (
          <li className={styles.changeItem} key={change.changeId} data-change-id={change.changeId}>
            <div>
              <span className={styles.meta}>{journeyLabel(change.impact, lang)}</span>
              <strong>{journeyLabel(change.optionId, lang)}</strong>
            </div>
            <p>{change.affectedIds.map((id) => journeyLabel(id, lang)).join(" · ")}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
