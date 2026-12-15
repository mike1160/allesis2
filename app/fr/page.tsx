import IntlHomePage, { intlMetadata } from "@/components/home/IntlHomePage";

export const metadata = intlMetadata("fr");

export default function Page() {
  return <IntlHomePage taal="fr" />;
}
