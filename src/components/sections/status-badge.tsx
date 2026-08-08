"use client";

import { useLang } from "@/hooks/use-lang";
import { localizeStatus, type DisplayStatus } from "@/lib/content";

export default function StatusBadge({ status }: { status: DisplayStatus }) {
  const { lang } = useLang();
  return <span className="status-badge"><span aria-hidden="true" />{localizeStatus(status, lang)}</span>;
}
