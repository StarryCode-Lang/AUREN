import RecordSkeleton from "@/components/sections/record-skeleton";
import { SITE_ROUTES } from "@/lib/site-map";

export default function MissionsPage() {
  return (
    <RecordSkeleton
      eyebrowKey="missions.eyebrow"
      titleKey="missions.title"
      leadKey="missions.lead"
      standardTitleKey="missions.standard"
      standardItems={[
        { titleKey: "missions.rule1.title", bodyKey: "missions.rule1.body" },
        { titleKey: "missions.rule2.title", bodyKey: "missions.rule2.body" },
        { titleKey: "missions.rule3.title", bodyKey: "missions.rule3.body" },
      ]}
      relatedTitleKey="missions.related"
      relatedItems={[
        { href: SITE_ROUTES.explore, titleKey: "missions.related.explore.title", bodyKey: "missions.related.explore.body" },
        { href: SITE_ROUTES.archive, titleKey: "missions.related.archive.title", bodyKey: "missions.related.archive.body" },
        { href: SITE_ROUTES.journal, titleKey: "missions.related.journal.title", bodyKey: "missions.related.journal.body" },
      ]}
    />
  );
}
