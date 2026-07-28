import RecordCollection from "@/components/content/record-collection";
import { archiveRecords } from "@/lib/content";

export default function ArchivePage() {
  return <RecordCollection records={archiveRecords} kind="archive" />;
}
