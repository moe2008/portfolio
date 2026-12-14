import LegalPage from "@/site/components/LegalPage";
import { datenschutz } from "@/site/legal";

export const metadata = {
  title: "Datenschutz – modev",
  description: "Datenschutzerklärung von modev, Moritz Dierker.",
};

export default function DatenschutzPage() {
  return <LegalPage page="datenschutz" doc={datenschutz} />;
}
