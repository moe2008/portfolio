import LegalPage from "@/site/components/LegalPage";
import { impressum } from "@/site/legal";

export const metadata = {
  title: "Impressum – modev",
  description: "Impressum und Anbieterkennzeichnung von modev, Moritz Dierker.",
};

export default function ImpressumPage() {
  return <LegalPage page="impressum" doc={impressum} />;
}
