"use client";

import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";
import PageHeader from "@/components/sections/page-header";
import ConceptBadge from "@/components/sections/concept-badge";
import Link from "next/link";
import { SITE_ROUTES } from "@/lib/site-map";

type SpecRow = { label: string; value: string; ok?: boolean };

type NetNode = {
  code: string;
  title: string;
  body: string;
  metric: string;
  metricUnit: string;
  spec: SpecRow[];
  future?: boolean;
};

export default function NetworkPage() {
  const { lang } = useLang();

  const nodeSpec = (
    labelKey: string,
    valueKey: string,
    ok?: boolean,
  ): SpecRow => ({ label: t(lang, labelKey), value: t(lang, valueKey), ok });

  const NODES: NetNode[] = [
  {
    code: "NODE ERT-01",
    title: t(lang, "net.node1.title"),
    body: t(lang, "net.node1.body"),
    metric: "0.00",
    metricUnit: "AU",
    spec: [
      nodeSpec("net.node1.spec1.label", "net.node1.spec1.value"),
      nodeSpec("net.node1.spec2.label", "net.node1.spec2.value"),
      nodeSpec("net.node1.spec3.label", "net.node1.spec3.value"),
      nodeSpec("net.node1.spec4.label", "net.node1.spec4.value"),
      { label: t(lang, "net.status.label"), value: t(lang, "net.status.nominal"), ok: true },
    ],
  },
  {
    code: "CORRIDOR TC-01",
    title: t(lang, "net.node2.title"),
    body: t(lang, "net.node2.body"),
    metric: "72",
    metricUnit: "hrs",
    spec: [
      nodeSpec("net.node2.spec1.label", "net.node2.spec1.value"),
      nodeSpec("net.node2.spec2.label", "net.node2.spec2.value"),
      nodeSpec("net.node2.spec3.label", "net.node2.spec3.value"),
      nodeSpec("net.node2.spec4.label", "net.node2.spec4.value"),
      { label: t(lang, "net.status.label"), value: t(lang, "net.status.nominal"), ok: true },
    ],
  },
  {
    code: "STATION L1P-03",
    title: t(lang, "net.node3.title"),
    body: t(lang, "net.node3.body"),
    metric: "1.5M",
    metricUnit: "km",
    spec: [
      nodeSpec("net.node3.spec1.label", "net.node3.spec1.value"),
      nodeSpec("net.node3.spec2.label", "net.node3.spec2.value"),
      nodeSpec("net.node3.spec3.label", "net.node3.spec3.value"),
      nodeSpec("net.node3.spec4.label", "net.node3.spec4.value"),
      { label: t(lang, "net.status.label"), value: t(lang, "net.status.nominal"), ok: true },
    ],
  },
  {
    code: "ORBIT LLO-02",
    title: t(lang, "net.node4.title"),
    body: t(lang, "net.node4.body"),
    metric: "100",
    metricUnit: "km alt",
    spec: [
      nodeSpec("net.node4.spec1.label", "net.node4.spec1.value"),
      nodeSpec("net.node4.spec2.label", "net.node4.spec2.value"),
      nodeSpec("net.node4.spec3.label", "net.node4.spec3.value"),
      nodeSpec("net.node4.spec4.label", "net.node4.spec4.value"),
      { label: t(lang, "net.status.label"), value: t(lang, "net.status.nominal"), ok: true },
    ],
  },
  {
    code: "STATION LSB-07",
    title: t(lang, "net.node5.title"),
    body: t(lang, "net.node5.body"),
    metric: "12,000",
    metricUnit: "pop",
    spec: [
      nodeSpec("net.node5.spec1.label", "net.node5.spec1.value"),
      nodeSpec("net.node5.spec2.label", "net.node5.spec2.value"),
      nodeSpec("net.node5.spec3.label", "net.node5.spec3.value"),
      nodeSpec("net.node5.spec4.label", "net.node5.spec4.value"),
      nodeSpec("net.node5.spec5.label", "net.node5.spec5.value"),
      { label: t(lang, "net.status.label"), value: t(lang, "net.status.nominal"), ok: true },
    ],
  },
  {
    code: t(lang, "net.futureCode"),
    title: t(lang, "net.node6.title"),
    body: t(lang, "net.node6.body"),
    metric: "2034",
    metricUnit: "",
    future: true,
    spec: [
      nodeSpec("net.node6.spec1.label", "net.node6.spec1.value"),
      nodeSpec("net.node6.spec2.label", "net.node6.spec2.value"),
      nodeSpec("net.node6.spec3.label", "net.node6.spec3.value"),
      { label: t(lang, "net.status.label"), value: t(lang, "net.status.planning") },
    ],
  },
];

  return (
    <div className="page">
      <PageHeader
        eyebrow={t(lang, "sub.network.eyebrow")}
        title={t(lang, "sub.network.title")}
      />
      <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 32 }}>
        <ConceptBadge variant="simulated" />
      </div>
      <Link href={SITE_ROUTES.networkInfrastructure} className="text-link">
        {t(lang, "net.infrastructureCta")}
      </Link>
      <div className="net-timeline">
        {NODES.map((node) => (
          <article
            className={`net-node${node.future ? " is-future" : ""}`}
            data-fade
            key={node.code}
          >
            <span className="net-dot" aria-hidden="true" />
            <div className="net-body">
              <p className="eyebrow" style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {node.code}
              {node.future ? <ConceptBadge variant="conceptual" /> : null}
            </p>
              <h2 className="net-title">{node.title}</h2>
              <p className="net-body">{node.body}</p>
            </div>
            <div className="net-metric-field">
              <div className="metric-xl">
                {node.metric}
                {node.metricUnit ? (
                  <span className="unit">{node.metricUnit}</span>
                ) : null}
              </div>
            </div>
            <div className="panel net-spec">
              <p className="eyebrow">{t(lang, "net.specs")}</p>
              <dl className="spec-rows" style={{ marginTop: 16 }}>
                {node.spec.map((row) => (
                  <div className="spec-row" key={row.label}>
                    <span className="label">{row.label}</span>
                    <span className={`value${row.ok ? " ok" : ""}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
