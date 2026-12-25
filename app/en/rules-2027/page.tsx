import RegelHubVertaald, { hubMetadata } from "@/components/toneel/RegelHubVertaald";

export const metadata = hubMetadata("en");

export default function Page() {
  return <RegelHubVertaald taal="en" />;
}
