import IntlHomePage, { intlMetadata } from "@/components/home/IntlHomePage";

export const metadata = intlMetadata("en");

export default function Page() {
  return <IntlHomePage taal="en" />;
}
