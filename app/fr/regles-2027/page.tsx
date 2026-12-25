import RegelHubVertaald, { hubMetadata } from "@/components/toneel/RegelHubVertaald";

export const metadata = hubMetadata("fr");

export default function Page() {
  return <RegelHubVertaald taal="fr" />;
}
