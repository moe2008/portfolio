import BlogClientPage from "./BlogClientPage";
import "../globals.css";

export const metadata = {
  title: "Blog - modev | Software Engineering",
  description:
    "Notizen aus der Praxis: KI im Produkt, Architektur und Betrieb.",
  keywords:
    "Software Engineering, KI im Produkt, EU AI Act, TypeScript, Next.js, Architektur, Webhooks",
  openGraph: {
    title: "Blog - modev | Software Engineering",
    description:
      "Notizen aus der Praxis: KI im Produkt, Architektur und Betrieb.",
    type: "website",
    locale: "de_DE",
  },
};

export default function BlogPage() {
  return <BlogClientPage />;
}
