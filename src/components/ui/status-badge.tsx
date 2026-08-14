"use client";

import { useLang } from "@/components/providers/language-provider";
import { localizeStatus, type DisplayStatus } from "@/content/records";

export default function StatusBadge({ status }: { status: DisplayStatus }) {
  const { lang } = useLang();
  return <span className="status-badge"><span aria-hidden="true" />{localizeStatus(status, lang)}</span>;
}
