import type { ContentStatus } from "@/lib/content";

export default function StatusBadge({ status }: { status: ContentStatus | "EDITORIAL" | "SOURCED RECORD" }) {
  return <span className="status-badge"><span aria-hidden="true" />{status}</span>;
}
