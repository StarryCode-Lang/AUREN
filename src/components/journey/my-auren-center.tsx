"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/static-link";
import { useJourneyContext } from "@/components/providers/journey-provider";
import { useLang } from "@/components/providers/language-provider";
import { getJourneyCopy } from "@/components/journey/journey-copy";
import { LocalDataControls } from "@/components/journey/local-data-controls";
import { ResumeCard } from "@/components/journey/resume-card";
import { StateMarker } from "@/components/journey/state-marker";
import type { JourneySessionV1 } from "@/lib/journey";
import { SITE_ROUTES } from "@/lib/site-map";
import styles from "@/components/journey/journey.module.css";

type Confirmation = Readonly<{ kind: "delete"; session: JourneySessionV1 }> | Readonly<{ kind: "clear" }>;

export default function MyAurenCenter() {
  const { lang } = useLang();
  const copy = getJourneyCopy(lang);
  const { store, snapshot } = useJourneyContext();
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState<string | null>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!confirmation) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setConfirmation(null);
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), [href], input:not([disabled])")];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    requestAnimationFrame(() => cancelRef.current?.focus());
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      const target = restoreFocusRef.current;
      if (target?.isConnected) requestAnimationFrame(() => target.focus());
    };
  }, [confirmation]);

  function requestConfirmation(next: Confirmation) {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setConfirmation(next);
  }

  function activate(sessionId: string) {
    const result = store.setActiveSession(sessionId);
    if (!result.ok) setError(result.error.message);
  }

  function openJourney(sessionId: string | null) {
    const result = store.setActiveSession(sessionId);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    window.location.assign(`/journey?lang=${lang === "zh" ? "zh-CN" : "en"}`);
  }

  function downloadExport() {
    const result = store.exportData();
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    const blob = new Blob([result.value.content], { type: result.value.mediaType });
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = result.value.filename;
    anchor.click();
    URL.revokeObjectURL(href);
    setError(null);
    setFeedback(copy.exportReady);
  }

  function confirmAction() {
    if (!confirmation) return;
    const result = confirmation.kind === "clear"
      ? store.clear()
      : store.deleteSession(confirmation.session.sessionId);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    setError(null);
    setFeedback(confirmation.kind === "clear" ? copy.cleared : copy.deleted);
    setConfirmation(null);
  }

  if (snapshot.status === "loading") {
    return <section className={`${styles.localCenter} ${styles.interactiveShell}`}><div className={styles.statePanel}><StateMarker status="pending" lang={lang} /><h2 className={styles.sectionHeading}>{copy.loadingTitle}</h2><p className={styles.body}>{copy.loadingBody}</p></div></section>;
  }
  if (snapshot.status === "unavailable") {
    return <section className={`${styles.localCenter} ${styles.interactiveShell}`}><div className={styles.statePanel}><StateMarker status="unavailable" lang={lang} /><h2 className={styles.sectionHeading}>{copy.unavailableTitle}</h2><p className={styles.body}>{copy.unavailableBody}</p><p className={styles.error}>{snapshot.error.message}</p></div></section>;
  }
  if (snapshot.status === "corrupt") {
    return <section className={`${styles.localCenter} ${styles.interactiveShell}`}><div className={styles.statePanel}><StateMarker status="corrupt" lang={lang} /><h2 className={styles.sectionHeading}>{copy.corruptTitle}</h2><p className={styles.body}>{copy.corruptBody}</p><p className={styles.error}>{snapshot.error.message}</p><div className={styles.actions}><button className={styles.danger} type="button" onClick={() => store.reset()} data-testid="reset-corrupt">{copy.reset}</button></div></div></section>;
  }

  const sessions = snapshot.envelope.sessions;
  const active = snapshot.envelope.activeSessionId
    ? sessions.find((session) => session.sessionId === snapshot.envelope.activeSessionId) ?? null
    : null;
  const completed = sessions.filter((session) => session.status === "completed" && session.sessionId !== active?.sessionId);
  const other = sessions.filter((session) => session.status !== "completed" && session.sessionId !== active?.sessionId);

  const renderCards = (items: readonly JourneySessionV1[]) => items.map((session) => (
    <ResumeCard
      key={session.sessionId}
      session={session}
      active={session.sessionId === active?.sessionId}
      lang={lang}
      onActivate={() => activate(session.sessionId)}
      onOpen={() => openJourney(session.sessionId)}
      onDelete={() => requestConfirmation({ kind: "delete", session })}
    />
  ));

  return (
    <section className={`${styles.localCenter} ${styles.interactiveShell}`} aria-label={copy.localCenterTitle}>
      <div className={styles.notice}>{feedback || copy.noAccount}<span className={styles.srOnly} role="status" aria-live="polite">{feedback}</span></div>
      {error ? <div className={styles.error} role="alert">{error}</div> : null}

      {sessions.length === 0 ? (
        <div className={styles.statePanel} data-testid="my-auren-empty">
          <StateMarker status="draft" lang={lang} />
          <h2 className={styles.sectionHeading}>{copy.emptyLocalTitle}</h2>
          <p className={styles.body}>{copy.emptyLocalBody}</p>
          <div className={styles.actions}><Link className={styles.primary} href={SITE_ROUTES.journey}>{copy.start}</Link></div>
        </div>
      ) : null}

      {active ? <section className={styles.localSection} aria-labelledby="active-journey-title"><p className={styles.eyebrow}>{copy.localDevice}</p><h2 id="active-journey-title">{copy.activeJourney}</h2>{renderCards([active])}</section> : null}
      {completed.length > 0 ? <section className={styles.localSection} aria-labelledby="completed-journeys-title"><p className={styles.eyebrow}>{copy.localDevice}</p><h2 id="completed-journeys-title">{copy.completedJourneys}</h2>{renderCards(completed)}</section> : null}
      {other.length > 0 ? <section className={styles.localSection} aria-labelledby="other-journeys-title"><p className={styles.eyebrow}>{copy.localDevice}</p><h2 id="other-journeys-title">{copy.otherJourneys}</h2>{renderCards(other)}</section> : null}

      {sessions.length > 0 ? <div className={styles.actions}><button className={styles.secondary} type="button" onClick={() => openJourney(null)} data-testid="start-another-journey">{copy.startAnother}</button></div> : null}

      <LocalDataControls lang={lang} disabled={sessions.length === 0} onExport={downloadExport} onClear={() => requestConfirmation({ kind: "clear" })} />

      {confirmation ? (
        <div className={styles.dialogBackdrop}>
          <section className={styles.dialog} ref={dialogRef} role="alertdialog" aria-modal="true" aria-labelledby="local-confirm-title" aria-describedby="local-confirm-body">
            <p className={styles.eyebrow}>{copy.localDevice}</p>
            <h2 id="local-confirm-title">{confirmation.kind === "clear" ? copy.clearTitle : copy.deleteTitle}</h2>
            <p className={styles.body} id="local-confirm-body">{confirmation.kind === "clear" ? copy.clearBody : copy.deleteBody}</p>
            <div className={styles.actions}>
              <button className={styles.secondary} type="button" ref={cancelRef} onClick={() => setConfirmation(null)}>{copy.cancel}</button>
              <button className={styles.danger} type="button" onClick={confirmAction} data-testid="confirm-local-delete">{confirmation.kind === "clear" ? copy.confirmClear : copy.confirmDelete}</button>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
