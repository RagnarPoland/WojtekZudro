import { SITE_CONTACT, SITE_NAME } from "../../lib/site";
import type { PrivacyDocument } from "./types";

export const privacyEn: PrivacyDocument = {
  title: "Privacy policy",
  kicker: "Legal notice",
  metaDescription:
    "Privacy policy and information on personal data processing for Wojciech Zudro Büroservice (GDPR).",
  updatedLabel: "Last updated: 28 November 2026",
  footerLinkLabel: "Privacy policy",
  sections: [
    {
      title: "1. Data controller",
      paragraphs: [
        `The controller within the meaning of Art. 4(7) GDPR is ${SITE_NAME}, Büroservice, ${SITE_CONTACT.officeAddress}, Germany.`,
        `Email: ${SITE_CONTACT.email}, phone: ${SITE_CONTACT.phoneDisplay}. Tax number: ${SITE_CONTACT.taxNumber}.`,
      ],
    },
    {
      title: "2. Scope",
      paragraphs: [
        "This policy applies to the Büroservice website and contact via the channels listed on the site — email, phone, WhatsApp, Messenger, or linked social profiles.",
        "The site is informational. There are no user accounts and no contact form that stores data in a site database — you reach out on your own initiative.",
      ],
    },
    {
      title: "3. What data we process",
      paragraphs: [
        "You provide data when you contact us (e.g. name, phone, email, message content, details about your case).",
        "When using the site, technical connection data may be processed (e.g. IP address, time, browser) — by hosting and, when loading the embedded Google map, by Google.",
        "We do not currently use our own visitor analytics (e.g. Google Analytics). If that changes, we will update this policy.",
      ],
    },
    {
      title: "4. Purposes and legal bases",
      paragraphs: [
        "Answering inquiries and providing Büroservice — Art. 6(1)(b) GDPR (contract steps/performance) or (f) (legitimate interest in correspondence and services).",
        "Making the website available — Art. 6(1)(f) GDPR (legitimate interest in presentation and security).",
        "Where consent is required (e.g. future tracking tools) — Art. 6(1)(a) GDPR.",
        "Legal obligations, e.g. tax and commercial law — Art. 6(1)(c) GDPR.",
      ],
    },
    {
      title: "5. Recipients and hosting",
      paragraphs: [
        "The site is published via GitHub Pages (GitHub, Inc. / Microsoft). The host may process technical connection data as needed to deliver the site.",
        "External links (WhatsApp, Messenger, Facebook, Instagram, LinkedIn, TikTok, YouTube, Google) are governed by those providers’ privacy policies.",
        "The contact page embeds a Google map. Google may collect data, including IP address: https://policies.google.com/privacy",
        "We disclose client data only when necessary for the service or required by law (e.g. authority, bank, landlord) — under contract, power of attorney, or law.",
      ],
    },
    {
      title: "6. Transfers outside the EEA",
      paragraphs: [
        "Hosting or social platforms may process data in the USA or other countries with safeguards under the GDPR (e.g. adequacy decisions, standard contractual clauses).",
      ],
    },
    {
      title: "7. Retention",
      paragraphs: [
        "We keep correspondence and case documents as long as needed for the service and thereafter as required by law (e.g. tax) or until an effective objection — with data minimisation in mind.",
        "Technical hosting data is retained per the host’s rules and our security needs.",
      ],
    },
    {
      title: "8. Your rights",
      paragraphs: [
        "You have rights of access, rectification, erasure, restriction, portability, and objection where processing is based on Art. 6(1)(f) GDPR — within GDPR limits.",
        "You may withdraw consent at any time without affecting prior lawful processing.",
        "You may lodge a complaint with a supervisory authority. For our office, the competent authority is the Landesbeauftragter für den Datenschutz Sachsen-Anhalt (Germany). You may also contact an authority in your country of residence.",
        `Privacy requests: ${SITE_CONTACT.email}.`,
      ],
    },
    {
      title: "9. Cookies",
      paragraphs: [
        "The site does not set its own marketing or profiling cookies.",
        "Third parties (e.g. Google for the map, platforms via external links) may use their own cookies.",
        "Your browser may cache technical data; you can limit this in browser settings.",
      ],
    },
    {
      title: "10. Voluntary provision",
      paragraphs: [
        "Providing contact details is voluntary but necessary for a reply and handling your case.",
      ],
    },
    {
      title: "11. Changes",
      paragraphs: [
        "We may update this policy when the site, law, or processing changes. The current version is always published here with the date at the top.",
      ],
    },
    {
      title: "12. Note",
      paragraphs: [
        "This text is for information only and is not legal advice.",
      ],
    },
  ],
};