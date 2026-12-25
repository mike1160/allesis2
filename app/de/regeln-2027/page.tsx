import RegelHubVertaald, { hubMetadata } from "@/components/toneel/RegelHubVertaald";

export const metadata = hubMetadata("de");

export default function Page() {
  return <RegelHubVertaald taal="de" />;
}
