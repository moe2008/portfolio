export const posts = [
  {
    slug: "ki-ins-produkt",
    date: "2026-12-02",
    readTime: 5,
    category: "Produkt",
    tags: ["KI", "Evals", "Fallback", "Produkt"],
    title: {
      de: "Wann ein Modell ins Produkt gehört",
      en: "When a Model Belongs in the Product",
    },
    excerpt: {
      de: "Ein Modell ist kein Feature. Es gehört ins Produkt, wenn die Aufgabe begrenzt ist, ein Fehler heilbar bleibt und Sie den Erfolg messen können.",
      en: "A model is not a feature. It belongs in the product when the task is bounded, a mistake stays recoverable, and you can measure success.",
    },
    body: `
      <h2>Drei Fragen vor dem ersten Prompt</h2>
      <p>Die Demo überzeugt schnell. Im Produkt zählt, was passiert, wenn das Modell danebenliegt, langsam antwortet oder am Monatsende mehr kostet als das Feature einbringt. Bevor ein Modell in den Ablauf kommt, kläre ich drei Punkte.</p>
      <ul>
        <li><strong>Die Ausgabe ist geschlossen.</strong> Klassifikation, Extraktion, ein Entwurf zum Bearbeiten. Ein offenes Gespräch ist selten das Produkt, sondern die Oberfläche davor.</li>
        <li><strong>Ein Fehler hat einen Weg zurück.</strong> Die Person sieht das Ergebnis, korrigiert es, oder eine Regel lehnt es ab. Was Geld bewegt, Zugriffe vergibt oder Preise setzt, bleibt deterministisch.</li>
        <li><strong>Es gibt echte Beispiele.</strong> Dreißig bis fünfzig Fälle aus dem echten Ablauf, bevor irgendetwas live geht. Ein Prompt, der sich gut angefühlt hat, ist kein Test.</li>
      </ul>
      <h3>Der Fallback ist das Feature</h3>
      <p>Wenn das Modell nicht antwortet oder Unsinn liefert, läuft der Weg, den es vorher schon gab: manuell, regelbasiert, oder die Aktion bleibt aus. Gibt es diesen Weg nicht, ist das Modell das Produkt. Dann gehört eine Auswertung in die Pipeline, und ein schlechteres Ergebnis blockiert das Release.</p>
      <p>So bleibt die Funktion erklärbar. Sie können sagen, was sie tut, was sie nicht tut, und was passiert, wenn sie ausfällt.</p>
    `,
  },
  {
    slug: "agenten-eine-aufgabe",
    date: "2026-11-18",
    readTime: 5,
    category: "Produkt",
    tags: ["Agenten", "Tools", "Freigabe", "Betrieb"],
    title: {
      de: "Agenten mit einer Aufgabe",
      en: "Agents With One Job",
    },
    excerpt: {
      de: "Ein Agent, der alles darf, scheitert an den Nebenwirkungen. Im Produkt bekommt er eine Aufgabe, typisierte Werkzeuge und ein Budget.",
      en: "An agent that may do anything fails on the side effects. In a product it gets one job, typed tools and a budget.",
    },
    body: `
      <h2>Eine Aufgabe, dann Schluss</h2>
      <p>Im Prototyp darf der Agent „sich kümmern“. Im Produkt ist jedes Werkzeug eine Nebenwirkung: eine Mail, eine Buchung, ein Datensatz. Deshalb bekommt der Lauf eine Aufgabe. Diese Datensätze lesen, diese Änderung vorschlagen, anhalten.</p>
      <h3>Was der Lauf darf</h3>
      <ul>
        <li><strong>Werkzeuge sind typisiert.</strong> Eingabe und Ausgabe haben ein Schema. Freitext, den das nächste Werkzeug interpretieren muss, ist eine zweite Fehlerquelle.</li>
        <li><strong>Entwurf und Ausführung sind getrennt.</strong> Der Agent schreibt den Entwurf. Eine Person gibt ihn frei. Ausgeführt wird dieser Entwurf, nicht ein zweiter Modellaufruf, der inzwischen etwas anderes meint.</li>
        <li><strong>Der Lauf hat ein Budget.</strong> Schritte, Tokens, Zeit. Ist das Budget aufgebraucht, endet der Lauf in einem sichtbaren Zustand. Kein stiller Retry, der die Schlange füllt.</li>
      </ul>
      <p>Die Freigabe ist keine Kosmetik. Sie ist die Stelle, an der aus einem Vorschlag eine Aktion wird, die Sie rückgängig machen oder genau einmal ausführen können.</p>
    `,
  },
  {
    slug: "ai-act-im-produkt",
    date: "2026-11-04",
    readTime: 5,
    category: "Compliance",
    tags: ["EU AI Act", "Logging", "DSGVO", "Produkt"],
    title: {
      de: "Der EU AI Act im Alltag eines Produktteams",
      en: "The EU AI Act in a Product Team's Day-to-Day",
    },
    excerpt: {
      de: "Die Verordnung ist in Kraft, die Fristen verschieben sich in Auslegung und Nachbesserungen. Für das Team zählt, ob das Modell hilft oder über eine Person entscheidet.",
      en: "The regulation is in force, and deadlines move with guidance and amendments. For the team, the question is whether the model assists or decides about a person.",
    },
    body: `
      <h2>Hilfe oder Entscheidung</h2>
      <p>Das ist keine Rechtsberatung. Die Verordnung gilt, die Pflichten greifen gestaffelt, und Auslegungen ändern sich. Die erste technische Frage ist trotzdem stabil: Hilft das System einer Person, oder trifft es eine Entscheidung über sie? Ein Score, eine Rangfolge oder eine Ablehnung, die den weiteren Ablauf bestimmt, ist der strengere Fall, bis jemand mit Mandat etwas anderes sagt.</p>
      <h3>Was ich unabhängig vom Datum einbaue</h3>
      <ul>
        <li>Zweck und Modellversion stehen schriftlich, nicht nur im Prompt-Kommentar.</li>
        <li>Eingabe und Ausgabe werden protokolliert, mit einer Frist, nach der sie gelöscht werden.</li>
        <li>Eine Person kann das Ergebnis überschreiben. Der Override bleibt nachvollziehbar.</li>
        <li>Kundendaten trainieren das Modell nicht nebenbei. Region und Auftragsverarbeitung gehören zum Feature, nicht in ein späteres Ticket.</li>
      </ul>
      <p>Protokoll und Override sind nützlich, auch wenn sich eine Frist verschiebt. Sie machen das Feature gegenüber Kundinnen und Kunden in einem Absatz erklärbar.</p>
    `,
  },
  {
    slug: "was-ein-request-kosten-darf",
    date: "2026-10-21",
    readTime: 4,
    category: "Betrieb",
    tags: ["Kosten", "Inferenz", "Caching", "Budgets"],
    title: {
      de: "Was ein Request kosten darf",
      en: "What a Request Is Allowed to Cost",
    },
    excerpt: {
      de: "Legen Sie den Centbetrag fest, bevor der Prompt clever wird. Danach ergeben sich Modellwahl, Cache und ein Budget, das die Funktion abschaltet.",
      en: "Set the price in cents before the prompt gets clever. Model choice, cache and a budget that disables the feature follow from that.",
    },
    body: `
      <h2>Erst die Zahl, dann der Prompt</h2>
      <p>„Dieser Screen darf 0,2 Cent pro Aufruf kosten.“ Mit dieser Zahl wird die Architektur konkret. Ohne sie gewinnt immer das größere Modell, weil die Antwort in der Demo besser klingt.</p>
      <ul>
        <li><strong>Zuerst der günstige Weg.</strong> Regel oder kleines Modell. Das große Modell nur, wenn der günstige Weg sich enthält.</li>
        <li><strong>Gleiche Eingabe, gleiche Antwort.</strong> Klassifikation und Extraktion lassen sich über einen Hash der Eingabe cachen. Den Cache an die Modellversion binden, sonst bleibt altes Verhalten nach einem Wechsel liegen.</li>
        <li><strong>Nicht bei jedem Tastendruck.</strong> Erst der abgeschickte Text geht ans Modell. Die Animation darf streamen, die Rechnung zählt Tokens.</li>
        <li><strong>Ein Tagesbudget mit Schalter.</strong> Ist es erreicht, fällt die Funktion auf den Fallback zurück. Besser als eine Rechnung, die Sie nächsten Monat lesen.</li>
      </ul>
      <p>Kosten sind damit eine Eigenschaft der Funktion, wie Latenz. Sie stehen im gleichen Blickfeld wie Fehler und Antwortzeit.</p>
    `,
  },
  {
    slug: "webhooks-die-zweimal-ankommen",
    date: "2026-10-07",
    readTime: 5,
    category: "Architektur",
    tags: ["Webhooks", "Idempotenz", "Queues", "Stripe"],
    title: {
      de: "Webhooks, die zweimal ankommen",
      en: "Webhooks That Arrive Twice",
    },
    excerpt: {
      de: "Zahlungsanbieter, Shops und eigene Queues liefern mindestens einmal. Der Handler muss ein zweites Mal dasselbe Ereignis überstehen.",
      en: "Payment providers, shops and your own queues deliver at least once. The handler has to survive the same event a second time.",
    },
    body: `
      <h2>Mindestens einmal heißt zweimal einplanen</h2>
      <p>Ein Webhook ist keine Garantie für genau eine Zustellung. Timeouts, Retries und ein Agent, der dieselbe Aktion noch einmal anstößt, sind der Normalfall. Der Handler muss das zweite Mal nichts Neues tun.</p>
      <h3>Der Ablauf, der das aushält</h3>
      <ol>
        <li>Die Ereignis-ID wird gespeichert, bevor die Nebenwirkung passiert. Ein Unique-Constraint ist die Sperre, kein If im Code.</li>
        <li>Zuerst der Schreibvorgang in der eigenen Datenbank, danach der externe Aufruf. Das Ergebnis des Aufrufs wird am selben Datensatz festgehalten.</li>
        <li>Die langsame Arbeit läuft nicht im Request, der in wenigen Sekunden antworten muss. Bestätigen, in die Queue legen, dann arbeiten.</li>
      </ol>
      <p>Löst ein Agent dieselbe Aktion aus, läuft sie durch denselben Handler. Ein zweiter Pfad „weil es die KI war“ ist der Weg, auf dem eine Zahlung zweimal abgebucht wird.</p>
    `,
  },
  {
    slug: "zwei-laender-eine-codebasis",
    date: "2026-09-16",
    readTime: 5,
    category: "Architektur",
    tags: ["i18n", "Datenresidenz", "Mehrländermodell", "Compliance"],
    title: {
      de: "Zwei Länder, eine Codebasis",
      en: "Two Countries, One Codebase",
    },
    excerpt: {
      de: "Sprache ist das kleinere Problem. Währung, Steuer, Rechtstexte und der Ort der Daten entscheiden, ob aus einem Produkt zwei werden.",
      en: "Language is the smaller problem. Currency, tax, legal copy and where the data sits decide whether one product becomes two.",
    },
    body: `
      <h2>Locale ist Verhalten</h2>
      <p>Eine Übersetzungsdatei macht aus einem deutschen Produkt kein schweizerisches. Datum, Währung, Mehrwertsteuer gegen MWST, Impressum und die Frage, in welchem Land die Daten liegen, ändern den Ablauf. Das gehört ins Modell, nicht in verstreute Bedingungen in der Oberfläche.</p>
      <ul>
        <li><strong>Ein Markt am Mandanten.</strong> Explizit, nicht <em>if country</em> in jeder Komponente. Preise, Steuersätze und Pflichttexte hängen daran.</li>
        <li><strong>Die strengere Region gewinnt.</strong> Steht im Vertrag, wo die Daten liegen. Ein späterer Umzug der Datenbank ist ein Projekt, kein Schalter.</li>
        <li><strong>Texte dürfen abweichen, der Kern nicht.</strong> Leere Zustände und Rechtstexte sind länderspezifisch. Routing, Tenancy und der Schreibpfad bleiben einer.</li>
      </ul>
      <p>So bleibt es eine Codebasis, wenn das zweite Land dazukommt. Die Unterschiede sind Daten. Der Ablauf ist gemeinsam, und ein drittes Land ist eine Zeile in der Konfiguration plus die Texte, nicht ein Fork.</p>
    `,
  },
];
