import { SITE_CONTACT, SITE_NAME } from "../../lib/site";
import type { PrivacyDocument } from "./types";

export const privacyNl: PrivacyDocument = {
  title: "Privacybeleid",
  kicker: "Juridische informatie",
  metaDescription:
    "Privacybeleid en informatie over de verwerking van persoonsgegevens voor Wojciech Zudro Büroservice (AVG/GDPR).",
  updatedLabel: "Laatste update: 28 november 2026",
  footerLinkLabel: "Privacybeleid",
  sections: [
    {
      title: "1. Verwerkingsverantwoordelijke",
      paragraphs: [
        `Verwerkingsverantwoordelijke in de zin van art. 4 lid 7 AVG is ${SITE_NAME}, Büroservice, ${SITE_CONTACT.officeAddress}, Duitsland.`,
        `E-mail: ${SITE_CONTACT.email}, telefoon: ${SITE_CONTACT.phoneDisplay}. Steuernummer: ${SITE_CONTACT.taxNumber}.`,
      ],
    },
    {
      title: "2. Reikwijdte",
      paragraphs: [
        "Dit beleid geldt voor de Büroservice-website en contact via de kanalen op de site — e-mail, telefoon, WhatsApp, Messenger of gelinkte socialmediaprofielen.",
        "De site is informatief. Er zijn geen gebruikersaccounts en geen contactformulier dat gegevens in een database van de site opslaat — u neemt zelf contact op.",
      ],
    },
    {
      title: "3. Welke gegevens",
      paragraphs: [
        "U verstrekt gegevens wanneer u contact opneemt (bijv. naam, telefoon, e-mail, inhoud van het bericht, informatie over uw zaak).",
        "Bij het gebruik van de site kunnen technische verbindingsgegevens worden verwerkt (bijv. IP-adres, tijdstip, browser) — door hosting en, bij het laden van de ingesloten Google-kaart, door Google.",
        "We gebruiken momenteel geen eigen bezoekersstatistiek (bijv. Google Analytics). Wijzigingen publiceren we hier.",
      ],
    },
    {
      title: "4. Doelen en rechtsgronden",
      paragraphs: [
        "Beantwoorden van vragen en Büroservice — art. 6 lid 1 onder b AVG (contractstappen/-uitvoering) of onder f (gerechtvaardigd belang bij correspondentie en dienstverlening).",
        "Beschikbaar stellen van de website — art. 6 lid 1 onder f AVG (gerechtvaardigd belang bij presentatie en beveiliging).",
        "Waar toestemming vereist is (bijv. toekomstige tracking) — art. 6 lid 1 onder a AVG.",
        "Wettelijke verplichtingen, bijv. fiscaal en handelsrecht — art. 6 lid 1 onder c AVG.",
      ],
    },
    {
      title: "5. Ontvangers en hosting",
      paragraphs: [
        "De site wordt gepubliceerd via GitHub Pages (GitHub, Inc. / Microsoft). De host kan technische verbindingsgegevens verwerken die nodig zijn om de site te leveren.",
        "Externe links (WhatsApp, Messenger, Facebook, Instagram, LinkedIn, TikTok, YouTube, Google) vallen onder het privacybeleid van die aanbieders.",
        "Op de contactpagina is een Google-kaart ingesloten. Google kan gegevens verzamelen, waaronder het IP-adres: https://policies.google.com/privacy",
        "Klantgegevens delen we alleen wanneer nodig voor de dienst of wettelijk verplicht (bijv. instantie, bank, verhuurder) — op basis van overeenkomst, volmacht of wet.",
      ],
    },
    {
      title: "6. Doorgifte buiten de EER",
      paragraphs: [
        "Hosting- of socialmediaplatforms kunnen gegevens in de VS of andere landen verwerken met waarborgen onder de AVG (bijv. adequaatheidsbesluit, standaardcontractbepalingen).",
      ],
    },
    {
      title: "7. Bewaartermijn",
      paragraphs: [
        "Correspondentie en zaakdocumenten bewaren we zolang nodig voor de dienst en daarna volgens wettelijke termijnen (bijv. fiscaal) of tot een geldig bezwaar — met dataminimalisatie.",
        "Technische hostinggegevens worden bewaard volgens de regels van de host en onze beveiligingsbehoeften.",
      ],
    },
    {
      title: "8. Uw rechten",
      paragraphs: [
        "U heeft recht op inzage, rectificatie, verwijdering, beperking, overdraagbaarheid en bezwaar bij verwerking op grond van art. 6 lid 1 onder f AVG — binnen de grenzen van de AVG.",
        "Toestemming kunt u te allen tijde intrekken zonder de rechtmatigheid van eerdere verwerking aan te tasten.",
        "U kunt een klacht indienen bij een toezichthoudende autoriteit. Voor onze vestiging is de Landesbeauftragter für den Datenschutz Sachsen-Anhalt (Duitsland) bevoegd. U kunt ook contact opnemen met een autoriteit in uw woonland.",
        `Privacyverzoeken: ${SITE_CONTACT.email}.`,
      ],
    },
    {
      title: "9. Cookies",
      paragraphs: [
        "De site plaatst geen eigen marketing- of profilingcookies.",
        "Derden (bijv. Google voor de kaart, platforms via externe links) kunnen eigen cookies gebruiken.",
        "Uw browser kan technische gegevens cachen; u kunt dit beperken in de browserinstellingen.",
      ],
    },
    {
      title: "10. Vrijwillige verstrekking",
      paragraphs: [
        "Het verstrekken van contactgegevens is vrijwillig maar noodzakelijk voor een antwoord en afhandeling van uw zaak.",
      ],
    },
    {
      title: "11. Wijzigingen",
      paragraphs: [
        "We passen dit beleid aan wanneer de site, het recht of de verwerking wijzigt. De actuele versie staat hier met de datum bovenaan de pagina.",
      ],
    },
    {
      title: "12. Opmerking",
      paragraphs: [
        "Deze tekst is ter informatie en vervangt geen individueel juridisch advies.",
      ],
    },
  ],
};