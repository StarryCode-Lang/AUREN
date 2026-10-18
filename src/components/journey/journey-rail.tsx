import { JOURNEY_STAGES } from "@/content/journey";
import { localize } from "@/lib/domain/localized";
import type { Lang } from "@/lib/i18n";
import type { JourneySessionV1, JourneyStepStatus } from "@/lib/journey";
import { getJourneyCopy, journeyLabel } from "@/components/journey/journey-copy";
import styles from "@/components/journey/journey.module.css";

export function JourneyRail({ session, lang }: { session: JourneySessionV1 | null; lang: Lang }) {
  const copy = getJourneyCopy(lang);
  return (
    <section aria-label={copy.stages}>
      <p className={styles.eyebrow}>{copy.stages}</p>
      <ol className={styles.rail}>
        {JOURNEY_STAGES.map((stage, index) => {
          const status: JourneyStepStatus = session?.steps.find((step) => step.stageId === stage.id)?.status ?? "pending";
          return (
            <li className={styles.railItem} data-status={status} key={stage.id} aria-current={status === "active" ? "step" : undefined}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <strong>{localize(stage.title, lang)}</strong>
              <span className={styles.meta}>{journeyLabel(status, lang)}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
