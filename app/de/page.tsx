import IntlHomePage, { intlMetadata } from "@/components/home/IntlHomePage";

export const metadata = intlMetadata("de");

export default function Page() {
  return <IntlHomePage taal="de" />;
}
