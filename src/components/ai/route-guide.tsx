"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/components/ui/static-link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/providers/language-provider";
import { buildRoute, type Intent } from "@/lib/router";
import { useJourneyContext } from "@/components/providers/journey-provider";

const intents: Intent[] = ["travel", "explore", "research", "cargo", "habitat", "professional", "archive", "missions"];

function routeHref(href: string, lang: "en" | "zh", intent: Intent) {
  const query = new URLSearchParams({ lang: lang === "zh" ? "zh-CN" : "en", intent });
  return `${href}?${query}`;
}

export default function RouteGuide() {
  const pathname = usePathname();
  const { lang } = useLang();
  const { snapshot } = useJourneyContext();
  const [intent, setIntent] = useState<Intent | null>(null);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("intent") as Intent | null;
    setIntent(value && intents.includes(value) ? value : null);
  }, [pathname]);

  const route = useMemo(() => intent ? buildRoute(intent, lang) : null, [intent, lang]);
  const activeJourney = snapshot.status === "ready"
    ? snapshot.envelope.sessions.find((session) => session.sessionId === snapshot.envelope.activeSessionId)
    : null;
  if (!intent || !route || activeJourney?.status === "planned" || activeJourney?.status === "in_progress") return null;

  const current = route.steps.findIndex((step) => step.href === pathname);
  const nextIndex = current >= 0 ? current + 1 : 0;
  const next = route.steps[nextIndex];
  const currentStep = current >= 0 ? route.steps[current] : null;

  const dismiss = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("intent");
    url.searchParams.delete("route");
    history.replaceState(history.state, "", `${url.pathname}${url.search}${url.hash}`);
    setIntent(null);
  };

  return (
    <aside className="route-guide" aria-label={lang === "zh" ? "推荐浏览路线" : "Recommended browsing route"}>
      <div>
        <span className="eyebrow">{lang === "zh" ? "推荐浏览路线" : "RECOMMENDED ROUTE"}</span>
        <strong>{`${Math.max(current + 1, 0)} / ${route.steps.length}`}</strong>
      </div>
      {next ? <Link href={routeHref(next.href, lang, intent)}>{lang === "zh" ? "下一步" : "Next"} · {next.label} <span aria-hidden="true">→</span></Link> : currentStep ? <span>{lang === "zh" ? "当前" : "Current"} · {currentStep.label}</span> : <Link href={`/?lang=${lang === "zh" ? "zh-CN" : "en"}`}>{lang === "zh" ? "返回首页并调整" : "Return home and adjust"} <span aria-hidden="true">→</span></Link>}
      <button type="button" onClick={dismiss} aria-label={lang === "zh" ? "关闭推荐路线" : "Dismiss recommended route"}>×</button>
    </aside>
  );
}
