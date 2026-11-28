import { SITE_CONTACT, SITE_NAME } from "../../lib/site";
import type { PrivacyDocument } from "./types";

export const privacyDe: PrivacyDocument = {
  title: "Datenschutzerklärung",
  kicker: "Rechtliche Hinweise",
  metaDescription:
    "Datenschutzerklärung zur Verarbeitung personenbezogener Daten im Büroservice von Wojciech Zudro (DSGVO).",
  updatedLabel: "Stand: 28. November 2026",
  footerLinkLabel: "Datenschutz",
  sections: [
    {
      title: "1. Verantwortlicher",
      paragraphs: [
        `Verantwortlicher im Sinne von Art. 4 Nr. 7 DSGVO ist ${SITE_NAME}, Büroservice, ${SITE_CONTACT.officeAddress}, Deutschland.`,
        `E-Mail: ${SITE_CONTACT.email}, Telefon: ${SITE_CONTACT.phoneDisplay}. Steuernummer: ${SITE_CONTACT.taxNumber}.`,
      ],
    },
    {
      title: "2. Geltungsbereich",
      paragraphs: [
        "Diese Erklärung gilt für die Büroservice-Website (nachfolgend „Website“) und den Kontakt über die in der Website genannten Kanäle — E-Mail, Telefon, WhatsApp, Messenger oder verlinkte Social-Media-Profile.",
        "Die Website ist informatorisch. Es gibt keine Benutzerkonten und kein Kontaktformular, das Daten in einer Website-Datenbank speichert — Sie kontaktieren uns auf eigenen Wunsch.",
      ],
    },
    {
      title: "3. Welche Daten",
      paragraphs: [
        "Sie geben Daten selbst an, wenn Sie uns kontaktieren (z. B. Name, Telefon, E-Mail, Inhalt der Nachricht, Angaben zu Ihrem Anliegen).",
        "Beim Aufruf der Website können technische Verbindungsdaten verarbeitet werden (z. B. IP-Adresse, Zeitpunkt, Browser) — durch das Hosting und beim Laden der eingebetteten Google-Karte durch Google.",
        "Derzeit setzen wir kein eigenes Besucherstatistik-Tool (z. B. Google Analytics) ein. Änderungen werden hier veröffentlicht.",
      ],
    },
    {
      title: "4. Zwecke und Rechtsgrundlagen",
      paragraphs: [
        "Beantwortung von Anfragen und Büroservice — Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung/-durchführung) oder lit. f (berechtigtes Interesse an Korrespondenz und Angebot).",
        "Bereitstellung der Website — Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an Darstellung und IT-Sicherheit).",
        "Soweit eine Einwilligung erforderlich ist (z. B. künftiges Tracking) — Art. 6 Abs. 1 lit. a DSGVO.",
        "Gesetzliche Pflichten, z. B. steuer- und handelsrechtlich — Art. 6 Abs. 1 lit. c DSGVO.",
      ],
    },
    {
      title: "5. Empfänger und Hosting",
      paragraphs: [
        "Die Website wird über GitHub Pages (GitHub, Inc. / Microsoft) bereitgestellt. Der Hoster kann technische Verbindungsdaten im erforderlichen Umfang verarbeiten.",
        "Externe Links (WhatsApp, Messenger, Facebook, Instagram, LinkedIn, TikTok, YouTube, Google) unterliegen den Datenschutzregeln der jeweiligen Anbieter.",
        "Auf der Kontaktseite ist eine Google-Karte eingebunden. Google kann Daten, u. a. die IP-Adresse, verarbeiten: https://policies.google.com/privacy",
        "Kundendaten geben wir nur weiter, wenn es für die Leistung oder gesetzlich erforderlich ist (z. B. Behörde, Bank, Vermieter) — auf Grundlage von Vertrag, Vollmacht oder Gesetz.",
      ],
    },
    {
      title: "6. Übermittlung in Drittländer",
      paragraphs: [
        "Hosting- oder Social-Media-Anbieter können Daten in den USA oder anderen Staaten verarbeiten — mit den in der DSGVO vorgesehenen Garantien (z. B. Angemessenheitsbeschluss, Standardvertragsklauseln).",
      ],
    },
    {
      title: "7. Speicherdauer",
      paragraphs: [
        "Korrespondenz und Unterlagen zum Anliegen bewahren wir so lange, wie für die Leistung nötig und danach gemäß gesetzlichen Fristen (z. B. steuerlich) oder bis zum wirksamen Widerspruch — unter Beachtung der Datensparsamkeit.",
        "Technische Hosting-Daten werden nach den Regeln des Hosters und unserer Sicherheitsanforderungen gespeichert.",
      ],
    },
    {
      title: "8. Ihre Rechte",
      paragraphs: [
        "Sie haben u. a. das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch gegen Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO — im Rahmen der DSGVO.",
        "Eine erteilte Einwilligung können Sie jederzeit widerrufen, ohne die Rechtmäßigkeit der Verarbeitung vor dem Widerruf zu beeinträchtigen.",
        "Sie können sich bei der Aufsichtsbehörde beschweren. Für unseren Sitz ist der Landesbeauftragter für den Datenschutz Sachsen-Anhalt zuständig.",
        `Anfragen zum Datenschutz: ${SITE_CONTACT.email}.`,
      ],
    },
    {
      title: "9. Cookies",
      paragraphs: [
        "Die Website setzt derzeit keine eigenen Cookies für Marketing oder Profiling.",
        "Dritte (z. B. Google bei der Karte, Plattformen über externe Links) können eigene Cookies verwenden.",
        "Ihr Browser kann technische Daten zwischenspeichern — Einstellungen können Sie in der Browser-Konfiguration anpassen.",
      ],
    },
    {
      title: "10. Pflicht zur Bereitstellung",
      paragraphs: [
        "Die Angabe von Kontaktdaten ist freiwillig, aber für eine Antwort und Bearbeitung Ihres Anliegens erforderlich.",
      ],
    },
    {
      title: "11. Änderungen",
      paragraphs: [
        "Wir passen diese Erklärung an, wenn sich Website, Recht oder Verarbeitung ändern. Die aktuelle Fassung steht hier mit Datum oben auf der Seite.",
      ],
    },
    {
      title: "12. Hinweis",
      paragraphs: [
        "Dieser Text dient der Information und ersetzt keine individuelle Rechtsberatung.",
      ],
    },
  ],
};