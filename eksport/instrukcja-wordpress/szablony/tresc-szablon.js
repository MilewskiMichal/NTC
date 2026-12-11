// Szkielet treści instrukcji dla typowej strony firmowej na WordPressie.
// Skopiuj, uzupełnij [w nawiasach], usuń rozdziały, których strona nie ma, dopisz jej własne ekrany.
// Budowa (z katalogu skryptów skilla):
//   node zbuduj.js ../klient/tresc.js ../klient/zrzuty ../klient/wynik/Instrukcja
//
// Każdy rys() potrzebuje pliku <nazwa>.jpg albo .png w katalogu zrzutów.
// Numery (1), (2) w tekście muszą pasować do ramek na zrzucie.
module.exports = ({ H1, H2, P, kroki, punkty, rys, ramka, tabela, wyroznienie }) => {

const STRONA = '[www.example.com]';

const meta = {
  tytul: 'Instrukcja obsługi strony internetowej',
  strona: STRONA,
  podtytul: 'Edycja treści, zdjęcia, menu, aktualizacje i kopie zapasowe',
  panel: `${STRONA}/wp-admin`,
  stan: '[Stan na 1 stycznia 2027 r. WordPress 7.1.]',
  naglowek: `Instrukcja obsługi strony ${STRONA}`,
  logo: 'logo.png', // w katalogu zrzutów; usuń pole, jeśli nie ma logo
  logoOpis: '[Logo firmy]',
  kolory: { glowny: '1F4493', akcent: '049899' }, // dopasuj do logo (szesnastkowo, bez #)
  wlasciwosci: { autor: '[Nazwa firmy]', tytul: `Instrukcja obsługi strony ${STRONA}`, opis: 'Instrukcja obsługi panelu WordPress' },
};

const tresc = [
  H1('Zanim zaczniesz'),
  P(`Ta instrukcja opisuje codzienną obsługę strony ${STRONA}: zmianę tekstów i zdjęć, menu, aktualizacje i kopie zapasowe. Każdy rozdział można czytać osobno.`),
  P('Na zrzutach ekranu czerwone ramki i numery pokazują, gdzie kliknąć. Te same numery są w tekście, np. (1).'),
  H2('Trzy rzeczy, o których trzeba pamiętać'),
  punkty([
    '**Zmiany działają od razu.** Po kliknięciu **Zapisz** albo **Opublikuj** zmianę widzą wszyscy odwiedzający. Przed zapisem możesz obejrzeć podgląd.',
    '**Większość pomyłek da się cofnąć.** Strony i wpisy mają historię zmian, a usunięte strony i wpisy przez 30 dni leżą w koszu.',
    '**Pliki w bibliotece mediów usuwają się od razu.** Nie ma dla nich kosza.',
  ]),
  ramka('uwaga', 'Ważne:', 'Przed większymi zmianami i przed każdą aktualizacją zrób kopię zapasową. Nie instaluj nowych wtyczek ani motywów bez konsultacji z opiekunem technicznym strony.'),

  H1('Logowanie i kokpit'),
  H2('Logowanie'),
  rys('01-logowanie', 'Ekran logowania do panelu', 260),
  kroki([
    `Wejdź na adres **${STRONA}/wp-admin**.`,
    'Wpisz nazwę użytkownika albo adres e-mail i hasło (1), a potem kliknij **Zaloguj się**.',
    'Jeśli nie pamiętasz hasła, kliknij **Nie pamiętasz hasła?** (2). Link do ustawienia nowego hasła przyjdzie mailem.',
  ]),

  H1('Edycja treści stron'),
  H2('Lista stron'),
  rys('02-strony', 'Lista stron: dodawanie (1) i edycja (2)'),
  kroki([
    'W menu po lewej kliknij **Strony**.',
    'Najedź myszą na tytuł strony i kliknij **Edytuj** (2). Nową stronę dodasz przyciskiem u góry (1).',
  ]),
  H2('Edytor strony'),
  rys('03-edytor', 'Edytor strony: treść (1) i zapis (2)'),
  P('Treść strony składa się z bloków: akapitów, nagłówków, zdjęć, przycisków. Kliknij tekst (1) i pisz jak w edytorze tekstu. Zmiany zapisz przyciskiem **Zapisz** (2).'),
  ramka('rada', 'Wskazówka:', 'Przed zapisem możesz obejrzeć stronę w podglądzie. Podgląd nie zmienia strony dla odwiedzających.'),

  H1('Zdjęcia i pliki'),
  H2('Biblioteka mediów'),
  rys('04-media', 'Biblioteka mediów: dodawanie (1) i szukanie (2)'),
  kroki([
    'W menu po lewej kliknij **Media**.',
    'Kliknij przycisk dodawania (1) i przeciągnij pliki z komputera albo wybierz je z dysku.',
    'Plik znajdziesz później po nazwie w polu szukania (2).',
  ]),
  H2('Jak przygotować zdjęcie'),
  punkty([
    'Format: **JPG** do zdjęć, **PNG** do grafik z przezroczystym tłem.',
    'Szerokość: [1600-2000] pikseli dla zdjęć na całą szerokość strony.',
    'Waga: do [500] KB. Większe pliki spowalniają stronę.',
    'Nazwa pliku: małe litery, bez polskich znaków i spacji, np. **hala-produkcyjna.jpg**.',
  ]),
  ramka('uwaga', 'Ważne:', 'Usunięcie pliku z biblioteki mediów jest od razu trwałe. Zniknie też ze wszystkich stron, na których był użyty.'),

  H1('Wpisy na blogu'),
  rys('05-wpisy', 'Lista wpisów i dodawanie nowego (1)'),
  kroki([
    'W menu po lewej kliknij **Wpisy**.',
    'Kliknij przycisk dodawania (1), wpisz tytuł i treść.',
    'W panelu po prawej wybierz kategorię i obrazek wyróżniający.',
    'Kliknij **Opublikuj**.',
  ]),

  H1('Menu strony'),
  rys('06-menu', 'Edycja menu: pozycja (1) i zapis (2)'),
  kroki([
    'Wejdź w **Wygląd → Menu**.',
    'Kliknij strzałkę przy pozycji (1), żeby zmienić jej napis. Kolejność zmienisz, przeciągając pozycje.',
    'Kliknij **Zapisz menu** (2).',
  ]),

  H1('Dane firmy i ustawienia strony'),
  rys('07-dostosuj', 'Wygląd → Dostosuj: tożsamość witryny (1)', 540),
  P('[Opisz, gdzie są dane firmy: adres, telefon, e-mail w stopce. Jeśli motyw ma własny ekran ustawień, opisz go tutaj.]'),

  H1('Aktualizacje'),
  H2('Jak zaktualizować'),
  rys('08-aktualizacje', 'Kokpit → Aktualizacje', 470),
  kroki([
    'Zrób kopię zapasową (rozdział Kopie zapasowe).',
    'Wejdź w **Kokpit → Aktualizacje**.',
    'Zaktualizuj wtyczki, potem motywy i tłumaczenia, na końcu WordPressa.',
    'Otwórz stronę w nowym oknie i sprawdź stronę główną, formularz kontaktowy i kilka podstron.',
  ]),
  H2('Wtyczki'),
  rys('09-wtyczki', 'Wtyczki i włączanie automatycznych aktualizacji (1)'),
  P('Przy wtyczkach, którym ufasz, możesz włączyć automatyczne aktualizacje (1).'),
  ramka('uwaga', 'Ważne:', 'Przed każdą aktualizacją zrób kopię zapasową. Jeśli po aktualizacji coś przestanie działać, nie próbuj naprawiać na własną rękę: skontaktuj się z opiekunem technicznym.'),

  H1('Kopie zapasowe'),
  P('[Czym robione są kopie (wtyczka, hosting), czy działają automatycznie, jak często i gdzie są przechowywane. Kroki kopii na żądanie ze zrzutem.]'),

  H1('Użytkownicy i hasła'),
  H2('Role użytkowników'),
  tabela({
    kolumny: ['Rola', 'Co może'],
    szerokosci: [2600, 7038],
    wiersze: [
      ['Administrator', 'wszystko, także wtyczki, użytkowników i ustawienia'],
      ['Redaktor', 'wszystkie strony i wpisy, także cudze; bez wtyczek i ustawień'],
      ['Autor', 'tylko własne wpisy'],
    ],
  }),
  H2('Nowy użytkownik'),
  rys('10-uzytkownicy', 'Lista użytkowników: dodawanie (1) i rola (2)'),
  kroki([
    'Wejdź w **Użytkownicy** i kliknij przycisk dodawania (1).',
    'Wpisz nazwę użytkownika i e-mail, wybierz rolę i kliknij **Dodaj nowego użytkownika**.',
  ]),
  H2('Zmiana hasła'),
  rys('12-haslo', 'Zmiana hasła w profilu (1)'),
  kroki([
    'Kliknij swoją nazwę w prawym górnym rogu i wybierz **Edytuj profil**.',
    'Kliknij **Ustaw nowe hasło** (1), wpisz hasło i kliknij **Zaktualizuj profil** na dole strony.',
  ]),

  H1('Słowniczek i kontakt'),
  H2('Słowniczek'),
  punkty([
    '**Kokpit**: panel administracyjny strony, do którego się logujesz.',
    '**Strona**: stała podstrona, np. O nas, Kontakt.',
    '**Wpis**: artykuł na blogu albo aktualność, z datą i kategorią.',
    '**Blok**: jeden element treści w edytorze, np. akapit, nagłówek, zdjęcie.',
    '**Wtyczka**: dodatek, który rozszerza możliwości strony.',
    '**Kopia zapasowa**: zapis całej strony, z którego można ją odtworzyć.',
  ]),
  H2('Kontakt w sprawach technicznych'),
  P('W sprawach technicznych, przy problemach po aktualizacji i przed instalowaniem nowych wtyczek skontaktuj się z opiekunem technicznym strony:'),
  wyroznienie('[uzupełnić: imię i nazwisko, telefon, e-mail opiekuna technicznego]'),
];

return { meta, tresc };
};
