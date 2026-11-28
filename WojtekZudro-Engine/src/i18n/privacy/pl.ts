import { SITE_CONTACT, SITE_NAME } from "../../lib/site";
import type { PrivacyDocument } from "./types";

export const privacyPl: PrivacyDocument = {
  title: "Polityka prywatności",
  kicker: "Informacja prawna",
  metaDescription:
    "Polityka prywatności i informacja o przetwarzaniu danych osobowych w serwisie Büroservice Wojciecha Zudro (RODO).",
  updatedLabel: "Stan na: 28 listopada 2026 r.",
  footerLinkLabel: "Polityka prywatności",
  sections: [
    {
      title: "1. Administrator danych",
      paragraphs: [
        `Administrator danych osobowych w rozumieniu art. 4 pkt 7 RODO jest ${SITE_NAME}, prowadzący działalność Büroservice, ${SITE_CONTACT.officeAddress}, Niemcy.`,
        `E-mail: ${SITE_CONTACT.email}, telefon: ${SITE_CONTACT.phoneDisplay}. Numer podatkowy: ${SITE_CONTACT.taxNumber}.`,
      ],
    },
    {
      title: "2. Zakres",
      paragraphs: [
        "Niniejsza polityka dotyczy strony internetowej Büroservice (dalej: „serwis”) oraz kontaktu z nami za pośrednictwem danych podanych w serwisie — m.in. e-mail, telefon, WhatsApp, Messenger lub profile społecznościowe, do których prowadzą linki.",
        "Serwis ma charakter informacyjny. Nie prowadzi kont użytkowników ani formularza kontaktowego zapisującego dane w bazie serwisu — piszesz lub dzwonisz po swojej inicjatywie, korzystając z podanych przez nas danych kontaktowych.",
      ],
    },
    {
      title: "3. Jakie dane przetwarzamy",
      paragraphs: [
        "Dane podajesz samodzielnie, kontaktując się z nami (np. imię i nazwisko, numer telefonu, adres e-mail, treść wiadomości, informacje o sprawie, której dotyczy Büroservice).",
        "Przy korzystaniu z serwisu technicznie mogą być przetwarzane dane połączenia (np. adres IP, data i czas żądania, przeglądarka, system) — przez hosting oraz, po wejściu na mapę w Google, przez Google.",
        "Obecnie nie używamy na stronie własnego narzędzia statystyk odwiedzin (np. Google Analytics). Jeśli to się zmieni, zaktualizujemy niniejszą politykę.",
      ],
    },
    {
      title: "4. Cele i podstawy prawne",
      paragraphs: [
        "Odpowiadanie na zapytania i prowadzenie Büroservice — art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy / wykonanie umowy) lub lit. f RODO (uzasadniony interes: prowadzenie korespondencji i oferty).",
        "Udostępnianie serwisu w internecie — art. 6 ust. 1 lit. f RODO (uzasadniony interes: prezentacja usług i bezpieczeństwo techniczne).",
        "W sprawach, w których wymagana jest odrędna zgoda (np. przyszłe narzędzia marketingowe z trackingiem) — art. 6 ust. 1 lit. a RODO.",
        "Obowiązki prawne, np. podatkowe i rachunkowe — art. 6 ust. 1 lit. c RODO.",
      ],
    },
    {
      title: "5. Odbiorcy i hosting",
      paragraphs: [
        "Serwis jest publikowany za pośrednictwem GitHub Pages (GitHub, Inc. / Microsoft). Hosting może przetwarzać dane techniczne połączenia w zakresie niezbędnym do dostarczenia strony.",
        "Po kliknięciu linków zewnętrznych (WhatsApp, Messenger, Facebook, Instagram, LinkedIn, TikTok, YouTube, Google) obowiązują polityki tych usługodawców — przekazujesz im dane według ich zasad.",
        "Na stronie kontaktowej osadzona jest mapa Google (iframe). Google może zbierać dane, w tym adres IP, zgodnie z polityką Google: https://policies.google.com/privacy",
        "Dane klienta w sprawach Büroservice ujawniamy wyłącznie, gdy jest to konieczne (np. urząd, bank, wynajmujący) — na podstawie umowy, pełnomocnictwa lub przepisów.",
      ],
    },
    {
      title: "6. Przekazywanie poza EOG",
      paragraphs: [
        "Usługodawcy hostingu lub platform społecznościowych mogą przetwarzać dane w USA lub innych państwach. Odbywa się to z zabezpieczeniami przewidzianymi w RODO (np. decyzje adekwatności, standardowe klauzule umowne).",
      ],
    },
    {
      title: "7. Okres przechowywania",
      paragraphs: [
        "Korespondencję i dokumenty związane ze sprawą przechowujemy tak długo, jak jest to potrzebne do realizacji usługi, a następnie przez okres wymagany przepisami (np. podatkowymi) lub do skutecznego wniesienia sprzeciwu — z zasadą minimalizacji.",
        "Dane techniczne z hostingu są przechowywane według zasad dostawcy hostingu i naszych uzasadnionych potrzeb bezpieczeństwa.",
      ],
    },
    {
      title: "8. Twoje prawa",
      paragraphs: [
        "Przysługują Ci: dostęp do danych, sprostowanie, usunięcie, ograniczenie przetwarzania, przenoszenie — w granicach RODO — oraz sprzeciw wobec przetwarzania na podstawie art. 6 ust. 1 lit. f RODO.",
        "Możesz wycofać zgodę w dowolnym momencie (jeśli przetwarzanie na niej polegało), bez wpływu na legalność wcześniejszego przetwarzania.",
        "Masz prawo wniesienia skargi do organu nadzorczego. Ze względu na siedzibę w Niemczech właściwy jest Landesbeauftragter für den Datenschutz Sachsen-Anhalt. Możesz też zwrócić się do organu w kraju Twojego zwykłego pobytu.",
        "Wnioski dotyczące danych osobowych kieruj na: " + SITE_CONTACT.email + ".",
      ],
    },
    {
      title: "9. Pliki cookies i lokalne dane",
      paragraphs: [
        "Serwis w obecnej formie nie ustawia własnych plików cookies służących marketingowi lub profilowaniu.",
        "Podmioty trzecie (np. Google przy wyświetleniu mapy, platformy po przejściu na zewnętrzny link) mogą używać cookies według własnych zasad.",
        "Przeglądarka może zapisywać dane techniczne (np. cache). Możesz je ograniczyć w ustawieniach przeglądarki.",
      ],
    },
    {
      title: "10. Dobrowolność podania danych",
      paragraphs: [
        "Podanie danych przy kontakcie jest dobrowolne, lecz niezbędne do odpowiedzi i prowadzenia sprawy. Brak danych kontaktowych uniemożliwi nam kontakt zwrotny.",
      ],
    },
    {
      title: "11. Zmiany",
      paragraphs: [
        "Politykę możemy aktualizować, gdy zmieni się serwis, prawo lub sposób przetwarzania danych. Aktualna wersja jest zawsze w tym miejscu z datą na górze strony.",
      ],
    },
    {
      title: "12. Uwaga",
      paragraphs: [
        "Niniejszy tekst ma charakter informacyjny i nie zastępuje indywidualnej porady prawnej. W razie wątpliwości skonsultuj się z radcą prawnym lub organem nadzorczym.",
      ],
    },
  ],
};