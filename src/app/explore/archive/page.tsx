import RecordCollection from "@/components/content/record-collection";
import { archiveRecords } from "@/content/records";

export default function ArchivePage() {
  return <RecordCollection records={archiveRecords} kind="archive" />;
}
