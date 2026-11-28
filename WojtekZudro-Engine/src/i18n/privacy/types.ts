export type PrivacySection = {
  title: string;
  paragraphs: string[];
};

export type PrivacyDocument = {
  title: string;
  kicker: string;
  metaDescription: string;
  updatedLabel: string;
  footerLinkLabel: string;
  sections: PrivacySection[];
};