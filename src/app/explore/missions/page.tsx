import RecordCollection from "@/components/content/record-collection";
import { missionRecords } from "@/content/records";

export default function MissionsPage() {
  return <RecordCollection records={missionRecords} kind="missions" />;
}
