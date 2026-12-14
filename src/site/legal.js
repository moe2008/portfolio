const ADDRESS = ["Moritz Dierker", "Lerchenstraße 34", "49577 Kettenkamp", "Deutschland"];
const EMAIL = "moritz@modev.de";

export const impressum = {
  title: { de: "Impressum", en: "Legal notice" },
  updated: { de: "Stand: November 2026", en: "Last updated: November 2026" },
  sections: [
    {
      title: { de: "Angaben gemäß § 5 DDG", en: "Information pursuant to § 5 DDG" },
      address: ADDRESS,
    },
    {
      title: { de: "Kontakt", en: "Contact" },
      contact: EMAIL,
    },
    {
      title: {
        de: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        en: "Responsible for content pursuant to § 18 (2) MStV",
      },
      address: ADDRESS,
    },
    {
      title: { de: "Verbraucherstreitbeilegung", en: "Consumer dispute resolution" },
      text: {
        de: [
          "Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
        ],
        en: [
          "I am neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
        ],
      },
    },
    {
      title: { de: "Haftung für Inhalte", en: "Liability for content" },
      text: {
        de: [
          "Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann ich jedoch keine Gewähr übernehmen. Als Diensteanbieter bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.",
        ],
        en: [
          "The content of this website has been created with the greatest care. However, I cannot guarantee that it is accurate, complete or up to date. As a service provider, I am responsible for my own content on these pages under general law.",
        ],
      },
    },
    {
      title: { de: "Haftung für Links", en: "Liability for links" },
      text: {
        de: [
          "Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für diese fremden Inhalte ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werde ich derartige Links umgehend entfernen.",
        ],
        en: [
          "This website contains links to external third-party websites over whose content I have no control. The respective provider or operator is always responsible for the content of linked pages. If I become aware of any legal violations, I will remove such links immediately.",
        ],
      },
    },
    {
      title: { de: "Urheberrecht", en: "Copyright" },
      text: {
        de: [
          "Die auf dieser Website erstellten Inhalte und Werke unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung.",
        ],
        en: [
          "The content and works on this website are subject to German copyright law. Reproduction, editing, distribution and any kind of use beyond the limits of copyright law require written consent.",
        ],
      },
    },
  ],
};

export const datenschutz = {
  title: { de: "Datenschutzerklärung", en: "Privacy policy" },
  updated: { de: "Stand: November 2026", en: "Last updated: November 2026" },
  intro: {
    de: "Der Schutz Ihrer persönlichen Daten ist mir wichtig. Diese Datenschutzerklärung informiert Sie über Art, Umfang und Zweck der Verarbeitung personenbezogener Daten auf dieser Website.",
    en: "Protecting your personal data matters to me. This privacy policy explains the type, scope and purpose of the processing of personal data on this website.",
  },
  sections: [
    {
      title: { de: "Verantwortliche Stelle", en: "Data controller" },
      text: {
        de: ["Verantwortlich für die Datenverarbeitung auf dieser Website ist:"],
        en: ["The party responsible for data processing on this website is:"],
      },
      address: ADDRESS,
      contact: EMAIL,
    },
    {
      title: { de: "Server-Log-Dateien", en: "Server log files" },
      text: {
        de: [
          "Der Provider dieser Website erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt. Dies sind: Browsertyp und -version, verwendetes Betriebssystem, Referrer-URL, IP-Adresse und Uhrzeit der Serveranfrage.",
          "Diese Daten werden ausschließlich verwendet, um einen störungsfreien Betrieb der Website zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.",
        ],
        en: [
          "The provider of this website automatically collects and stores information in so-called server log files, which your browser transmits automatically. These are: browser type and version, operating system, referrer URL, IP address and time of the server request.",
          "This data is used solely to ensure the trouble-free operation of the website. The legal basis is Art. 6 (1) (f) GDPR.",
        ],
      },
    },
    {
      title: { de: "Cookies und lokale Speicherung", en: "Cookies and local storage" },
      text: {
        de: [
          "Diese Website setzt keine Cookies und verwendet keine Tracking- oder Analyse-Tools. Ihre Spracheinstellung wird ausschließlich lokal in Ihrem Browser (localStorage) gespeichert und nicht an mich übertragen. Sie können diesen Eintrag jederzeit über die Einstellungen Ihres Browsers löschen.",
        ],
        en: [
          "This website does not set cookies and does not use any tracking or analytics tools. Your language preference is stored only locally in your browser (localStorage) and is not transmitted to me. You can delete this entry at any time in your browser settings.",
        ],
      },
    },
    {
      title: { de: "Schriftarten", en: "Fonts" },
      text: {
        de: [
          "Die auf dieser Website verwendeten Schriftarten werden lokal vom eigenen Server ausgeliefert. Beim Aufruf der Seite wird keine Verbindung zu Servern von Google oder anderen Schriftanbietern hergestellt.",
        ],
        en: [
          "The fonts used on this website are served locally from this website's own server. No connection is made to servers of Google or other font providers when you visit the site.",
        ],
      },
    },
    {
      title: { de: "Kontaktformular", en: "Contact form" },
      text: {
        de: [
          "Wenn Sie mir über das Kontaktformular eine Anfrage senden, werden Ihre Angaben aus dem Formular einschließlich der von Ihnen angegebenen Kontaktdaten zur Bearbeitung der Anfrage und für mögliche Anschlussfragen gespeichert. Diese Daten gebe ich nicht ohne Ihre Einwilligung weiter.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Anbahnung eines Vertrags zusammenhängt, andernfalls Art. 6 Abs. 1 lit. f DSGVO.",
        ],
        en: [
          "If you send me an inquiry via the contact form, the information you provide, including your contact details, is stored in order to process the inquiry and to answer any follow-up questions. I do not share this data without your consent.",
          "The legal basis is Art. 6 (1) (b) GDPR if your inquiry relates to a potential contract, otherwise Art. 6 (1) (f) GDPR.",
        ],
      },
    },
    {
      title: { de: "Ihre Rechte", en: "Your rights" },
      text: {
        de: [
          "Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger sowie den Zweck der Verarbeitung. Außerdem haben Sie das Recht auf Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit sowie das Recht, der Verarbeitung zu widersprechen.",
          "Darüber hinaus haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.",
        ],
        en: [
          "You have the right at any time to receive free information about your stored personal data, its origin and recipients, and the purpose of processing. You also have the right to rectification, erasure, restriction of processing and data portability, as well as the right to object to processing.",
          "You also have the right to lodge a complaint with a data protection supervisory authority.",
        ],
      },
    },
    {
      title: { de: "Datensicherheit", en: "Data security" },
      text: {
        de: [
          "Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an „https://“ in der Adresszeile Ihres Browsers.",
        ],
        en: [
          "For security reasons and to protect the transmission of confidential content, this website uses TLS encryption. You can recognise an encrypted connection by “https://” in your browser's address bar.",
        ],
      },
    },
    {
      title: { de: "Änderungen", en: "Changes" },
      text: {
        de: [
          "Ich behalte mir vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder Änderungen meiner Leistungen abbildet.",
        ],
        en: [
          "I reserve the right to amend this privacy policy so that it always meets current legal requirements or reflects changes to my services.",
        ],
      },
    },
  ],
};
