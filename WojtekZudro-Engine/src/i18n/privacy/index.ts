import type { Locale } from "../types";
import { privacyDe } from "./de";
import { privacyEn } from "./en";
import { privacyNl } from "./nl";
import { privacyPl } from "./pl";
import type { PrivacyDocument } from "./types";

export type { PrivacyDocument, PrivacySection } from "./types";

export function getPrivacyPolicy(locale: Locale): PrivacyDocument {
  if (locale === "en") return privacyEn;
  if (locale === "de") return privacyDe;
  if (locale === "nl") return privacyNl;
  return privacyPl;
}