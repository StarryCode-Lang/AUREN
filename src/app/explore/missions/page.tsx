import RecordCollection from "@/components/content/record-collection";
import { missionRecords } from "@/lib/content";

export default function MissionsPage() {
  return <RecordCollection records={missionRecords} kind="missions" />;
}
