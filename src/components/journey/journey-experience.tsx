"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useJourneyContext } from "@/components/providers/journey-provider";
import { useLang } from "@/components/providers/language-provider";
import {
  ChangeSummary,
} from "@/components/journey/change-summary";
import { getJourneyCopy } from "@/components/journey/journey-copy";
import { JourneyBrief } from "@/components/journey/journey-brief";
import { JourneyDecision } from "@/components/journey/journey-decision";
import { JourneyRail } from "@/components/journey/journey-rail";
import { HandoverLedger } from "@/components/journey/handover-ledger";
import { SimulationBoundary } from "@/components/journey/simulation-boundary";
import { StateMarker } from "@/components/journey/state-marker";
import {
  FIRST_LUNAR_VISIT_SCENARIO,
  composeJourneyPlan,
  decodeJourneyEntryPrefill,
  dispatchJourneyCommand,
  startJourneySession,
  type FirstLunarVisitParameters,
  type JourneyCommand,
  type JourneyEventDependencies,
  type JourneySessionV1,
} from "@/lib/journey";
import styles from "@/components/journey/journey.module.css";

const DEFAULT_PARAMETERS: FirstLunarVisitParameters = {
  purposeCategory: "orientation",
  stayRange: "short-stay",
  handoffPreference: "minimal-handoff",
  disclosurePreference: "minimum",
};

function createStableId(prefix: string): string {
  const random = globalThis.crypto?.randomUUID?.().toLowerCase() ?? `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
  return `${prefix}-${random}`;
}

function sameParameters(left: FirstLunarVisitParameters | null, right: FirstLunarVisitParameters) {
  return left?.purposeCategory === right.purposeCategory
    && left.stayRange === right.stayRange
    && left.handoffPreference === right.handoffPreference
    && left.disclosurePreference === right.disclosurePreference;
}

export default function JourneyExperience() {
  const { lang } = useLang();
  const copy = getJourneyCopy(lang);
  const { store, snapshot } = useJourneyContext();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [parameters, setParameters] = useState<FirstLunarVisitParameters>(DEFAULT_PARAMETERS);
  const [boundaryConfirmed, setBoundaryConfirmed] = useState(false);
  const [boundaryError, setBoundaryError] = useState(false);
  const [prefilled, setPrefilled] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const dependencies = useMemo<JourneyEventDependencies>(() => ({
    createId: () => createStableId("event"),
    now: () => new Date().toISOString(),
  }), []);

  const session = useMemo(() => {
    if (snapshot.status !== "ready" || snapshot.envelope.activeSessionId === null) return null;
    return snapshot.envelope.sessions.find((candidate) => candidate.sessionId === snapshot.envelope.activeSessionId) ?? null;
  }, [snapshot]);

  const composition = useMemo(() => session?.parameters ? composeJourneyPlan(session.parameters) : null, [session?.parameters]);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setPrefilled(query.get("intent") === "travel" && decodeJourneyEntryPrefill(query) !== null);
  }, []);

  useEffect(() => {
    if (session?.parameters) setParameters(session.parameters);
  }, [session?.sessionId, session?.parameters]);

  useEffect(() => {
    if (session?.status === "configured") {
      setBoundaryConfirmed(false);
      setBoundaryError(false);
    }
    if (session) requestAnimationFrame(() => headingRef.current?.focus());
  }, [session?.status, session?.sessionId]);

  function persist(next: JourneySessionV1): boolean {
    const saved = store.saveSession(next);
    if (!saved.ok) {
      setError(saved.error.message);
      return false;
    }
    setError(null);
    return true;
  }

  function apply(base: JourneySessionV1, command: JourneyCommand): JourneySessionV1 | null {
    const result = dispatchJourneyCommand(base, command, dependencies);
    if (!result.ok) {
      setError(result.error.message);
      return null;
    }
    return result.session;
  }

  function handleStart() {
    const query = new URLSearchParams(window.location.search);
    const prefill = decodeJourneyEntryPrefill(query) ?? undefined;
    const result = startJourneySession(createStableId("session"), dependencies, prefill);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    if (persist(result.session)) setAnnouncement(copy.configTitle);
  }

  function handleDraft(sessionDraft: JourneySessionV1) {
    const selected = apply(sessionDraft, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" });
    if (selected && persist(selected)) setAnnouncement(copy.configTitle);
  }

  function handleConfiguration(event: FormEvent<HTMLFormElement>, configured: JourneySessionV1) {
    event.preventDefault();
    if (!boundaryConfirmed) {
      setError(null);
      setBoundaryError(true);
      return;
    }
    setBoundaryError(false);
    let next = configured;
    if (!sameParameters(configured.parameters, parameters)) {
      const updated = apply(next, { type: "UPDATE_PARAMETERS", parameters });
      if (!updated) return;
      next = updated;
    }
    const confirmed = apply(next, { type: "CONFIRM_BOUNDARY" });
    if (confirmed && persist(confirmed)) setAnnouncement(copy.reviewTitle);
  }

  function handleAttach(reviewed: JourneySessionV1) {
    if (!composition?.ok) {
      setError(composition && !composition.ok ? composition.error.message : copy.operationError);
      return;
    }
    const attached = apply(reviewed, { type: "ATTACH_PLAN", plan: composition.plan });
    if (attached && persist(attached)) setAnnouncement(copy.plannedTitle);
  }

  function handleStartStages(planned: JourneySessionV1) {
    const started = apply(planned, { type: "START_JOURNEY" });
    if (started && persist(started)) setAnnouncement(copy.activeTitle);
  }

  function handleAdvance(active: JourneySessionV1) {
    if (active.currentStageId) {
      const advanced = apply(active, { type: "COMPLETE_STAGE", stageId: active.currentStageId });
      if (advanced && persist(advanced)) setAnnouncement(copy.activeTitle);
      return;
    }
    if (!composition?.ok) {
      setError(copy.operationError);
      return;
    }
    const completed = apply(active, {
      type: "COMPLETE_JOURNEY",
      result: { resultId: composition.result.resultId, planId: composition.result.planId },
    });
    if (completed && persist(completed)) setAnnouncement(copy.completedTitle);
  }

  function handleModify(current: JourneySessionV1) {
    let next = current;
    if (next.status === "completed") {
      const reopened = apply(next, { type: "REOPEN_SESSION" });
      if (!reopened) return;
      next = reopened;
    }
    const returned = apply(next, { type: "RETURN_TO_CONFIGURATION" });
    if (returned && persist(returned)) setAnnouncement(copy.configTitle);
  }

  if (snapshot.status === "loading") {
    return <section className={`${styles.experience} ${styles.interactiveShell}`} aria-live="polite"><div className={styles.statePanel}><StateMarker status="pending" lang={lang} /><h2 className={styles.sectionHeading}>{copy.loadingTitle}</h2><p className={styles.body}>{copy.loadingBody}</p></div></section>;
  }

  if (snapshot.status === "unavailable") {
    return <section className={`${styles.experience} ${styles.interactiveShell}`}><div className={styles.statePanel}><StateMarker status="unavailable" lang={lang} /><h2 className={styles.sectionHeading}>{copy.unavailableTitle}</h2><p className={styles.body}>{copy.unavailableBody}</p><p className={styles.error}>{snapshot.error.message}</p></div></section>;
  }

  if (snapshot.status === "corrupt") {
    return <section className={`${styles.experience} ${styles.interactiveShell}`}><div className={styles.statePanel}><StateMarker status="corrupt" lang={lang} /><h2 className={styles.sectionHeading}>{copy.corruptTitle}</h2><p className={styles.body}>{copy.corruptBody}</p><p className={styles.error}>{snapshot.error.message}</p><div className={styles.actions}><button className={styles.danger} type="button" onClick={() => store.reset()}>{copy.reset}</button></div></div></section>;
  }

  return (
    <section className={`${styles.experience} ${styles.interactiveShell}`} aria-label={lang === "zh" ? "Journey 交互模拟" : "Interactive Journey simulation"}>
      <div className={styles.notice}>{announcement || copy.simulated}<span className={styles.srOnly} role="status" aria-live="polite">{announcement}</span></div>
      <JourneyRail session={session} lang={lang} />
      {error ? <div className={styles.error} role="alert">{error}</div> : null}

      {!session ? (
        <div className={styles.statePanel} data-testid="journey-empty">
          <div className={styles.stateHeader}>
            <div><p className={styles.eyebrow}>{copy.localDevice}</p><h2 ref={headingRef} tabIndex={-1}>{copy.emptyTitle}</h2><p>{copy.emptyBody}</p></div>
            <StateMarker status="draft" lang={lang} />
          </div>
          {prefilled ? <p className={styles.notice}>{copy.prefilled}</p> : null}
          <SimulationBoundary lang={lang} />
          <div className={styles.actions}><button className={styles.primary} type="button" onClick={handleStart} data-testid="start-journey">{copy.start}</button></div>
        </div>
      ) : null}

      {session?.status === "draft" ? (
        <div className={styles.statePanel} data-testid="journey-draft"><div className={styles.stateHeader}><div><h2 ref={headingRef} tabIndex={-1}>{copy.emptyTitle}</h2><p>{copy.emptyBody}</p></div><StateMarker status={session.status} lang={lang} /></div><div className={styles.actions}><button className={styles.primary} type="button" onClick={() => handleDraft(session)}>{copy.start}</button></div></div>
      ) : null}

      {session?.status === "configured" ? (
        <div className={styles.statePanel} data-testid="journey-configured">
          <div className={styles.stateHeader}><div><p className={styles.eyebrow}>{copy.simulated}</p><h2 ref={headingRef} tabIndex={-1}>{copy.configTitle}</h2><p>{copy.configBody}</p></div><StateMarker status={session.status} lang={lang} /></div>
          <form className={styles.form} onSubmit={(event) => handleConfiguration(event, session)}>
            <JourneyDecision id="purpose-category" legend={copy.purpose} description={lang === "zh" ? "只保存公开情境枚举，不保存自由文本。" : "Stores only a public context enum, never free text."} options={FIRST_LUNAR_VISIT_SCENARIO.parameterOptions.purposeCategory} value={parameters.purposeCategory} onChange={(purposeCategory) => setParameters((current) => ({ ...current, purposeCategory }))} lang={lang} />
            <JourneyDecision id="stay-range" legend={copy.stay} description={lang === "zh" ? "这是结构区间，不是现实日期或可用性。" : "A structural range, not dates or availability."} options={FIRST_LUNAR_VISIT_SCENARIO.parameterOptions.stayRange} value={parameters.stayRange} onChange={(stayRange) => setParameters((current) => ({ ...current, stayRange }))} lang={lang} />
            <JourneyDecision id="handoff-preference" legend={copy.handoff} description={lang === "zh" ? "此选择会直接改变计划步骤与交接数量。" : "This choice directly changes plan steps and handover count."} options={FIRST_LUNAR_VISIT_SCENARIO.parameterOptions.handoffPreference} value={parameters.handoffPreference} onChange={(handoffPreference) => setParameters((current) => ({ ...current, handoffPreference }))} lang={lang} />
            <JourneyDecision id="disclosure-preference" legend={copy.disclosure} description={lang === "zh" ? "两项都只保存非敏感枚举。" : "Both options remain non-sensitive enum-only records."} options={FIRST_LUNAR_VISIT_SCENARIO.parameterOptions.disclosurePreference} value={parameters.disclosurePreference} onChange={(disclosurePreference) => setParameters((current) => ({ ...current, disclosurePreference }))} lang={lang} />
            <SimulationBoundary lang={lang} checked={boundaryConfirmed} errorMessage={boundaryError ? copy.boundaryCheck : null} onChange={(checked) => { setBoundaryConfirmed(checked); if (checked) setBoundaryError(false); }} />
            <button className={styles.primary} type="submit" data-testid="review-plan">{copy.review}</button>
          </form>
        </div>
      ) : null}

      {session?.status === "ready_for_review" && composition?.ok ? (
        <div className={styles.statePanel} data-testid="journey-review">
          <div className={styles.stateHeader}><div><p className={styles.eyebrow}>{copy.simulated}</p><h2 ref={headingRef} tabIndex={-1}>{copy.reviewTitle}</h2><p>{copy.reviewBody}</p></div><StateMarker status={session.status} lang={lang} /></div>
          <SimulationBoundary lang={lang} />
          <ChangeSummary plan={composition.plan} lang={lang} />
          <HandoverLedger plan={composition.plan} lang={lang} />
          <div className={styles.actions}><button className={styles.primary} type="button" onClick={() => handleAttach(session)} data-testid="attach-plan">{copy.attach}</button><button className={styles.secondary} type="button" onClick={() => handleModify(session)}>{copy.modify}</button></div>
        </div>
      ) : null}

      {session?.status === "planned" && composition?.ok ? (
        <div className={styles.statePanel} data-testid="journey-planned">
          <div className={styles.stateHeader}><div><p className={styles.eyebrow}>{copy.simulated}</p><h2 ref={headingRef} tabIndex={-1}>{copy.plannedTitle}</h2><p>{copy.plannedBody}</p></div><StateMarker status={session.status} lang={lang} /></div>
          <ChangeSummary plan={composition.plan} lang={lang} />
          <HandoverLedger plan={composition.plan} lang={lang} />
          <div className={styles.actions}><button className={styles.primary} type="button" onClick={() => handleStartStages(session)} data-testid="start-stages">{copy.beginStages}</button><button className={styles.secondary} type="button" onClick={() => handleModify(session)}>{copy.modify}</button></div>
        </div>
      ) : null}

      {session?.status === "in_progress" ? (
        <div className={styles.statePanel} data-testid="journey-active">
          <div className={styles.stateHeader}><div><p className={styles.eyebrow}>{copy.currentStage}: {session.currentStageId ?? copy.completedTitle}</p><h2 ref={headingRef} tabIndex={-1}>{copy.activeTitle}</h2><p>{copy.activeBody}</p></div><StateMarker status={session.status} lang={lang} /></div>
          <SimulationBoundary lang={lang} />
          <div className={styles.actions}><button className={styles.primary} type="button" onClick={() => handleAdvance(session)} data-testid="advance-stage">{session.currentStageId ? copy.completeStage : copy.completeJourney}</button></div>
        </div>
      ) : null}

      {session?.status === "completed" && composition?.ok ? (
        <>
          <JourneyBrief plan={composition.plan} result={composition.result} lang={lang} headingRef={headingRef} />
          <div className={styles.actions}><button className={styles.secondary} type="button" onClick={() => handleModify(session)} data-testid="reopen-modify">{copy.reopenModify}</button></div>
        </>
      ) : null}
    </section>
  );
}
