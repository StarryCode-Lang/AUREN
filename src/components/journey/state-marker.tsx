import type { Lang } from "@/lib/i18n";
import { journeyLabel } from "@/components/journey/journey-copy";
import styles from "@/components/journey/journey.module.css";

export function StateMarker({ status, lang }: { status: string; lang: Lang }) {
  return <span className={styles.marker}>{journeyLabel(status, lang)}</span>;
}
