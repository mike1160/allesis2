import RegelHubVertaald, { hubMetadata } from "@/components/toneel/RegelHubVertaald";

export const metadata = hubMetadata("th");

export default function Page() {
  return <RegelHubVertaald taal="th" />;
}
