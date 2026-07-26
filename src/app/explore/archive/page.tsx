import RecordSkeleton from "@/components/sections/record-skeleton";
import { SITE_ROUTES } from "@/lib/site-map";

export default function ArchivePage() {
  return (
    <RecordSkeleton
      eyebrowKey="archive.eyebrow"
      titleKey="archive.title"
      leadKey="archive.lead"
      standardTitleKey="archive.standard"
      standardItems={[
        { titleKey: "archive.rule1.title", bodyKey: "archive.rule1.body" },
        { titleKey: "archive.rule2.title", bodyKey: "archive.rule2.body" },
        { titleKey: "archive.rule3.title", bodyKey: "archive.rule3.body" },
      ]}
      relatedTitleKey="archive.related"
      relatedItems={[
        { href: SITE_ROUTES.explore, titleKey: "archive.related.explore.title", bodyKey: "archive.related.explore.body" },
        { href: SITE_ROUTES.missions, titleKey: "archive.related.missions.title", bodyKey: "archive.related.missions.body" },
        { href: SITE_ROUTES.journal, titleKey: "archive.related.journal.title", bodyKey: "archive.related.journal.body" },
      ]}
      media={{ src: "/assets/mission-archive-editorial-cover.png", alt: "Conceptual exploration archive materials" }}
    />
  );
}
