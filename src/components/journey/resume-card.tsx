import { JOURNEY_STAGES } from "@/content/journey";
import { FIRST_LUNAR_VISIT_SCENARIO, type JourneySessionV1 } from "@/lib/journey";
import { localize } from "@/lib/domain/localized";
import type { Lang } from "@/lib/i18n";
import { getJourneyCopy, journeyLabel } from "@/components/journey/journey-copy";
import { StateMarker } from "@/components/journey/state-marker";
import styles from "@/components/journey/journey.module.css";

export function ResumeCard({
  session,
  active,
  lang,
  onActivate,
  onOpen,
  onDelete,
}: {
  session: JourneySessionV1;
  active: boolean;
  lang: Lang;
  onActivate: () => void;
  onOpen: () => void;
  onDelete: () => void;
}) {
  const copy = getJourneyCopy(lang);
  const currentStage = session.currentStageId
    ? JOURNEY_STAGES.find((stage) => stage.id === session.currentStageId)
    : null;
  const lastEventAt = session.eventLog[session.eventLog.length - 1]?.occurredAt;
  const localTimestamp = lastEventAt
    ? new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(lastEventAt))
    : null;

  return (
    <article className={styles.resumeCard} data-session-status={session.status} data-testid={`resume-${session.status}`}>
      <div>
        <div className={styles.briefMeta}>
          <StateMarker status={session.status} lang={lang} />
          {active ? <span className={styles.marker}>{lang === "zh" ? "活动记录" : "ACTIVE RECORD"}</span> : null}
        </div>
        <h3>{localize(FIRST_LUNAR_VISIT_SCENARIO.title, lang)}</h3>
        <p>
          {copy.currentStage}: {currentStage ? localize(currentStage.title, lang) : journeyLabel(session.status, lang)}
          {session.plan ? ` · ${journeyLabel(session.plan.profileId, lang)}` : ""}
        </p>
        {localTimestamp ? <p className={styles.meta}>{lang === "zh" ? "最后本地事件" : "LAST LOCAL EVENT"} · {localTimestamp}</p> : null}
      </div>
      <div className={styles.cardActions}>
        <button className={styles.primary} type="button" onClick={onOpen} data-testid={`open-${session.status}`}>
          {session.status === "completed" ? copy.reviewBrief : copy.resume}
        </button>
        {!active ? <button className={styles.secondary} type="button" onClick={onActivate}>{copy.makeActive}</button> : null}
        <button className={styles.textButton} type="button" onClick={onDelete} data-testid={`delete-${session.status}`}>{copy.delete}</button>
      </div>
    </article>
  );
}
