import Link from "@/components/ui/static-link";
import { JOURNEY_STAGES } from "@/content/journey";
import { localize } from "@/lib/domain/localized";
import type { Lang } from "@/lib/i18n";
import type { JourneyPlan, JourneyResultData } from "@/lib/journey";
import { SITE_ROUTES } from "@/lib/site-map";
import { getJourneyCopy, journeyLabel } from "@/components/journey/journey-copy";
import { SimulationBoundary } from "@/components/journey/simulation-boundary";
import { HandoverLedger } from "@/components/journey/handover-ledger";
import styles from "@/components/journey/journey.module.css";
import type { Ref } from "react";

export function JourneyBrief({ plan, result, lang, headingRef }: { plan: JourneyPlan; result: JourneyResultData; lang: Lang; headingRef?: Ref<HTMLHeadingElement> }) {
  const copy = getJourneyCopy(lang);
  return (
    <article className={styles.brief} data-testid="journey-brief" aria-labelledby="journey-brief-title">
      <span className={styles.marker}>{copy.simulated}</span>
      <h2 id="journey-brief-title" ref={headingRef} tabIndex={-1}>{copy.completedTitle}</h2>
      <p className={styles.intro}>{copy.completedBody}</p>
      <div className={styles.briefMeta}>
        <span className={styles.marker}>{journeyLabel(result.profileId, lang)}</span>
        <span className={styles.marker}>{copy.localDevice}</span>
      </div>

      <section className={styles.documentSection} aria-labelledby="brief-stages-title">
        <p className={styles.eyebrow}>{copy.briefStages}</p>
        <h3 className={styles.sectionHeading} id="brief-stages-title">{lang === "zh" ? "计划、服务与概念节点" : "Plan, services, and concept nodes"}</h3>
        <ol className={styles.briefStages}>
          {result.brief.stages.map((stage, index) => {
            const definition = JOURNEY_STAGES.find((candidate) => candidate.id === stage.stageId)!;
            return (
              <li className={styles.briefStage} key={stage.stageId}>
                <span className={styles.meta}>{String(index + 1).padStart(2, "0")}</span>
                <div><h4>{localize(definition.title, lang)}</h4><p>{stage.stepIds.map((id) => journeyLabel(id, lang)).join(" · ")}</p></div>
                <p>{stage.serviceIds.map((id) => journeyLabel(id, lang)).join(" · ")}<br />{stage.networkNodeIds.map((id) => journeyLabel(id, lang)).join(" · ")}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <HandoverLedger plan={plan} lang={lang} />

      <section className={styles.documentSection} aria-labelledby="brief-unresolved-title">
        <p className={styles.eyebrow}>{copy.unresolved}</p>
        <h3 className={styles.sectionHeading} id="brief-unresolved-title">{lang === "zh" ? "现实世界仍需另行确认" : "Real-world questions remain separate"}</h3>
        <ul className={styles.changeList}>
          {plan.unresolvedItems.map((item) => <li className={styles.changeItem} key={item.itemId}><strong>{journeyLabel(item.reasonId, lang)}</strong><p>{item.stageId ? journeyLabel(item.stageId, lang) : copy.simulated}</p></li>)}
        </ul>
      </section>

      <section className={styles.documentSection} aria-labelledby="brief-policy-title">
        <p className={styles.eyebrow}>{copy.dataPolicy}</p>
        <h3 className={styles.sectionHeading} id="brief-policy-title">{copy.localDevice}</h3>
        <p className={styles.body}>{result.brief.dataPolicyIds.map((id) => journeyLabel(id, lang)).join(" · ")}</p>
      </section>

      <SimulationBoundary lang={lang} />
      <div className={styles.actions}>
        <Link className={styles.primary} href={SITE_ROUTES.myAuren}>{copy.myAuren}</Link>
        <Link className={styles.secondary} href={SITE_ROUTES.network}>{copy.networkContext}</Link>
      </div>
    </article>
  );
}
