"use client";

import Link from "@/components/ui/static-link";
import { useJourneyContext } from "@/components/providers/journey-provider";
import { useLang } from "@/components/providers/language-provider";
import { getJourneyCopy, journeyLabel } from "@/components/journey/journey-copy";
import { composeJourneyPlan } from "@/lib/journey";
import type { ServiceId } from "@/lib/domain/ids";
import { SITE_ROUTES } from "@/lib/site-map";
import styles from "@/components/journey/journey.module.css";

export function JourneyContextCard({ serviceId }: { serviceId?: ServiceId }) {
  const { lang } = useLang();
  const copy = getJourneyCopy(lang);
  const { snapshot } = useJourneyContext();

  if (snapshot.status !== "ready" || snapshot.envelope.activeSessionId === null) return null;
  const session = snapshot.envelope.sessions.find((candidate) => candidate.sessionId === snapshot.envelope.activeSessionId);
  if (!session?.parameters || !session.plan || !["planned", "in_progress", "completed"].includes(session.status)) return null;
  const composition = composeJourneyPlan(session.parameters);
  if (!composition.ok || composition.plan.planId !== session.plan.planId) return null;

  const handovers = serviceId
    ? composition.plan.handovers.filter((handover) => handover.fromServiceId === serviceId || handover.toServiceId === serviceId)
    : composition.plan.handovers;
  if (serviceId && handovers.length === 0) return null;

  const nodes = [...new Set(handovers.map((handover) => handover.atNodeId))];
  return (
    <aside className={styles.contextCard} data-testid={serviceId ? `journey-service-context-${serviceId}` : "journey-network-context"} aria-labelledby={`journey-context-${serviceId ?? "network"}`}>
      <p className={styles.eyebrow}>{copy.simulated}</p>
      <h2 id={`journey-context-${serviceId ?? "network"}`}>{serviceId ? copy.serviceRole : copy.contextTitle}</h2>
      <p>{copy.contextBody}</p>
      <ul className={styles.contextList}>
        {serviceId ? <li><strong>{journeyLabel(serviceId, lang)}</strong><span>{handovers.map((handover) => `${journeyLabel(handover.fromServiceId, lang)} → ${journeyLabel(handover.toServiceId, lang)}`).join(" · ")}</span></li> : null}
        <li><strong>{copy.node}</strong><span>{nodes.map((node) => journeyLabel(node, lang)).join(" · ")}</span></li>
        {handovers.map((handover) => (
          <li key={handover.handoverId}>
            <strong>{journeyLabel(handover.stageId, lang)}</strong>
            <span>{journeyLabel(handover.fromServiceId, lang)} → {journeyLabel(handover.toServiceId, lang)} · {journeyLabel(handover.responsibilityChangeId, lang)}</span>
          </li>
        ))}
      </ul>
      <div className={styles.actions}><Link className={styles.secondary} href={SITE_ROUTES.journey}>{copy.returnJourney}</Link></div>
    </aside>
  );
}
