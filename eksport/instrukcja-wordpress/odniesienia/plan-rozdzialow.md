# Plan rozdziałów

Typowy układ instrukcji dla strony firmowej. Rozdziały z gwiazdką (*) są tylko wtedy, gdy strona ma daną funkcję. Kolejność idzie od tego, co redaktor robi najczęściej, do rzeczy rzadkich i technicznych.

Przy każdym rozdziale: co napisać i jakie zrzuty zrobić. Nazwy zrzutów są przykładowe.

## 1. Zanim zaczniesz

Bez zrzutów. Jeden akapit: co opisuje instrukcja i że rozdziały można czytać osobno. Jedno zdanie o ramkach i numerach na zrzutach. Potem 3 najważniejsze zasady jako punkty, np.:
- zmiany działają od razu po zapisie,
- (*) wersje językowe to osobne treści,
- większość pomyłek da się cofnąć (historia zmian, kosz przez 30 dni), z wyjątkiem plików w bibliotece mediów.

Ramka `uwaga`: kopia przed większymi zmianami, nie instalować wtyczek bez opiekuna.

## 2. Logowanie i kokpit

- Logowanie: adres panelu, kroki. Zrzut ekranu logowania (wąski, 240-280 px).
- Ekran startowy i menu: co jest w menu, do czego służą pozycje. Zrzut kokpitu albo ekranu startowego motywu.
- (*) Uproszczone menu motywu i jak włączyć pełne.
- Wylogowanie i hasło: odesłanie do rozdziału o użytkownikach.

Zrzuty: `01-logowanie`, `02-kokpit`, (*) `03-pelne-menu`.

## 3. Edycja treści stron

Najdłuższy rozdział. Śródtytuły:
- Jak zbudowane są strony (sekcje, bloki; co jest stałe, a co edytowalne).
- Skąd wejść do edycji: lista stron i pasek **Edytuj stronę** na stronie publicznej.
- Edytor strony: z czego się składa (treść, pasek górny, panel ustawień).
- Zmiana tekstu, zmiana zdjęcia w bloku, przyciski i odnośniki.
- Zapisywanie i podgląd.
- Przywracanie wcześniejszej wersji (rewizje).
- (*) Wersja angielska albo inne języki.
- Nowa strona i dodanie jej do menu.

Zrzuty: lista stron, pasek na stronie publicznej, edytor, edycja tekstu, zdjęcie w bloku, przycisk z oknem adresu, porównanie wersji, (*) edytor wersji językowej.

## 4. Zdjęcia i pliki

- Biblioteka mediów: dodawanie i szukanie.
- Jak przygotować zdjęcie: format (JPG do zdjęć, PNG do grafik z przezroczystością, WebP), wymiary w pikselach (np. 1600-2000 px szerokości dla zdjęć na całą szerokość), waga (do ok. 300-500 KB), nazwy plików bez polskich znaków.
- Opis zdjęcia (tekst alternatywny): po co i jak pisać; (*) w każdym języku.
- Pliki PDF: dodawanie, link do pliku, podmiana.
- Ramka `uwaga`: usunięcie pliku z biblioteki jest od razu trwałe.

Zrzuty: biblioteka, szczegóły pliku z polem opisu.

## 5. (*) Własne treści: produkty, realizacje, oferty, zespół

Wszystko, co motyw dodaje jako osobny typ treści. Śródtytuły:
- Jak to działa na stronie (zrzut strony publicznej z oznaczeniem, skąd się biorą dane).
- Lista, filtrowanie po kategorii.
- Dodawanie, pola formularza (co wpisać w które pole, przykłady), edycja.
- Kolejność wyświetlania.
- Usuwanie i przywracanie z kosza.
- Kategorie.
- (*) Tabela: które pole trafia do której kolumny na stronie, `H2(..., { nowaStrona: true })`.

## 6. (*) Wpisy na blogu / aktualności

Lista wpisów, nowy wpis z obrazkiem wyróżniającym i kategorią, podpis autora, szkic i publikacja z datą w przyszłości.

## 7. (*) Zapytania z formularzy

Gdzie trafiają zgłoszenia (mail i lista w panelu), lista, szczegóły, co zrobić ze spamem, jak długo trzymać dane (RODO: usuwać, gdy nie są potrzebne). Zrzuty z zasłoniętymi danymi, w podpisie "(dane przykładowe)".

## 8. Dane firmy, menu i ustawienia strony

- (*) Dane firmy w **Wygląd → Dostosuj** albo na ekranie ustawień motywu (adres, telefon, e-mail, stopka).
- Tożsamość witryny: nazwa, ikona strony (favicon).
- (*) Ustawienia formularzy: adres, na który przychodzą zgłoszenia, treść potwierdzenia.
- Menu strony: zmiana kolejności, etykiety, dodanie strony.

Zrzuty Dostosuj kadruj do panelu bocznego z kawałkiem podglądu.

## 9. Aktualizacje

- Co się aktualizuje (WordPress, wtyczki, motyw, tłumaczenia) i dlaczego to ważne.
- Jak zaktualizować: kopia, potem **Kokpit → Aktualizacje**, potem sprawdzenie strony.
- Wtyczki i automatyczne aktualizacje.
- (*) Własny motyw: nie aktualizuje się z panelu, zmiany robi opiekun.
- Gdy po aktualizacji coś nie działa: kogo powiadomić, co podać, przywrócenie kopii.
- Ramka `uwaga`: zawsze kopia przed aktualizacją.

Zrzuty: ekran aktualizacji, lista wtyczek z kolumną automatycznych aktualizacji.

## 10. Kopie zapasowe

Czym robione są kopie, kopia na żądanie (kroki), kopie automatyczne (czy są włączone, jak często, gdzie leżą), przywracanie (zwykle z pomocą opiekuna). Jeśli kopie automatyczne są wyłączone, napisz to wprost i zgłoś użytkownikowi.

## 11. (*) Pamięć podręczna

Dlaczego zmiana może nie być widoczna od razu, jak wyczyścić cache (z paska u góry), kiedy to potrzebne.

## 12. Użytkownicy i hasła

- Role (Administrator, Redaktor, Autor, Współpracownik, Subskrybent) w prostych słowach i kto powinien mieć jaką.
- Nowy użytkownik, zmiana hasła, usunięcie konta (przypisanie treści innej osobie).
- Bezpieczeństwo kont: osobne konto dla każdej osoby, silne hasła, menedżer haseł, usuwanie kont osób, które odeszły.

## 13. Dobre praktyki i rozwiązywanie problemów

Krótka lista dobrych nawyków. Potem "Gdy coś nie działa" jako para objaw - co zrobić, np.: zmiany niewidoczne (cache, inna wersja językowa), nie mogę się zalogować (reset hasła), strona się nie wczytuje (kontakt z opiekunem, nie aktualizować na ślepo), formularz nie przychodzi (spam, adres w ustawieniach).

## 14. Słowniczek i kontakt

8-12 pojęć prostymi słowami. Kontakt do opiekuna technicznego: imię, telefon, e-mail, godziny. Jeśli nie znasz, `wyroznienie('[uzupełnić: ...]')`.

## Ile tego ma być

Dla typowej strony firmowej: 12-14 rozdziałów, 25-35 zrzutów, 25-35 stron A4. Prosta strona (kilka podstron i blog) zmieści się w 15 stronach. Nie dopisuj rozdziałów o funkcjach, których klient nie będzie używał.
