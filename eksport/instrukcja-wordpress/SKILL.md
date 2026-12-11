---
name: instrukcja-wordpress
description: Tworzy instrukcję obsługi strony na WordPressie dla klienta w Wordzie (.docx, A4) i w Markdown, ze zrzutami ekranu panelu oznaczonymi czerwonymi ramkami i numerami, które odpowiadają krokom w tekście. Użyj, gdy ktoś prosi o instrukcję obsługi strony, poradnik do panelu WordPress, dokumentację dla redakcji, materiały szkoleniowe albo "jak zmieniać treści, dodawać produkty, aktualizować wtyczki i robić kopie". Zawiera skrypty Playwright do zrzutów (logowanie, ramki, zasłanianie danych osobowych, kadrowanie, blokada autozapisu) i generator Worda z gotowym układem (strona tytułowa z logo, spis treści, numerowane kroki, ramki uwag, tabele, podpisy rysunków, stopka z numerem strony).
---

# Instrukcja obsługi strony WordPress (Word + zrzuty panelu)

Efekt: instrukcja dla osoby bez wiedzy technicznej, która ma sama prowadzić stronę. Każdy rozdział to jeden temat, każda czynność to numerowane kroki, a zrzut nad krokami pokazuje czerwonymi ramkami, gdzie kliknąć. Numery w ramkach, np. (1), są te same co w tekście.

Wzorzec gotowej instrukcji jest w `przyklad/` (strona firmowa z własnym motywem, katalogiem produktów i dwiema wersjami językowymi: 14 rozdziałów, 34 zrzuty, 34 strony A4). Zanim zaczniesz pisać, przejrzyj `przyklad/tresc.js` i kilka zrzutów z `przyklad/zrzuty/`, żeby złapać ton i gęstość.

## Pliki

| Plik | Do czego |
|---|---|
| `skrypty/zrzuty.js` | biblioteka do zrzutów panelu (Playwright) |
| `skrypty/model.js` | klocki treści: H1, H2, P, kroki, punkty, rys, ramka, tabela, wyroznienie |
| `skrypty/zbuduj.js` | składa treść i zrzuty w .docx i .md |
| `skrypty/docx.js`, `markdown.js`, `obrazy.js` | silnik składu (zwykle nie trzeba ich ruszać) |
| `skrypty/podglad.sh` | PDF i arkusze miniatur stron do sprawdzenia układu |
| `szablony/tresc-szablon.js` | szkielet treści z typowymi rozdziałami |
| `szablony/zrzuty-szablon.js` | szkielet sesji zrzutów (lista ujęć dla standardowego WordPressa) |
| `odniesienia/plan-rozdzialow.md` | jakie rozdziały, co w nich napisać, jakie zrzuty zrobić |
| `odniesienia/selektory-wordpress.md` | adresy ekranów panelu i sprawdzone selektory |
| `odniesienia/lekcje.md` | pułapki przy zrzutach i składzie. **Przeczytaj przed zrzutami.** |
| `przyklad/` | treść wzorcowej instrukcji, lista ujęć i część zrzutów |

## Wymagania

- Node 18 lub nowszy, pakiety `docx` i `playwright` z Chromium. Jeśli `require('docx')` albo `require('playwright')` nie działa: `npm install docx playwright && npx playwright install chromium` w katalogu roboczym.
- Do podglądu: LibreOffice (`soffice`), `pdftoppm` (poppler-utils), `montage` (ImageMagick). Do kontroli tekstu przyda się `pandoc`.
- Zrzuty wymagają przeglądarki z dostępem do panelu strony, czyli Claude Code (w terminalu albo w chmurze) z siecią, która przepuszcza adres strony. Bez dostępu do strony (np. czat bez internetu) poproś użytkownika o zrzuty ekranu i zbuduj z nich instrukcję. Ramki dorysujesz wtedy np. ImageMagickiem.

## Przebieg pracy

### 1. Zakres i dostęp

Ustal z użytkownikiem:
- adres strony i panelu, język panelu (skrypty i teksty zakładają polski),
- kto będzie czytał (zwykle redaktor albo właściciel firmy, bez wiedzy technicznej),
- co strona ma poza standardem: własny motyw, własne typy treści (produkty, realizacje), pola własne, wersje językowe, formularze, sklep, wtyczki do kopii i pamięci podręcznej,
- kto jest opiekunem technicznym (trafi do rozdziału z kontaktem; jeśli nie wiesz, zostaw `wyroznienie('[uzupełnić: ...]')`).

Dostęp: login i hasło administratora. Najlepiej osobne, tymczasowe konto tylko do zrzutów, usuwane po pracy. Hasło trzymaj w zmiennych środowiskowych (`WP_LOGIN`, `WP_HASLO`) albo w pliku `.env` poza repozytorium. Nigdy nie wpisuj go do treści instrukcji, commitów ani odpowiedzi. Jeśli strona ma kopię testową zgodną z produkcją, rób zrzuty na kopii.

### 2. Rozpoznanie

Zaloguj się i spisz, zanim cokolwiek napiszesz:
- menu panelu z własnymi ekranami motywu i wtyczek,
- typy treści, kategorie, pola w formularzach (metaboxy),
- edytor: blokowy czy klasyczny; motyw blokowy (menu w **Wygląd → Edytor**) czy klasyczny (**Wygląd → Menu**, **Wygląd → Dostosuj**),
- wtyczki z wersjami i stanem automatycznych aktualizacji,
- jak działają wersje językowe, gdzie trafiają zgłoszenia z formularzy, czym robione są kopie i czy jest pamięć podręczna.

Dobierz rozdziały z `odniesienia/plan-rozdzialow.md`. Pomiń to, czego strona nie ma, dopisz jej własne ekrany. Przy okazji zanotuj problemy, które warto zgłosić użytkownikowi (wyłączone kopie, stare wtyczki, konta, których nikt nie używa).

### 3. Zrzuty

1. Skopiuj `szablony/zrzuty-szablon.js` do katalogu roboczego i ułóż listę ujęć. Jedno ujęcie to jeden plik i jeden rysunek w instrukcji. Nazwy plików z numerem kolejnym: `01-logowanie`, `02-strony`...
2. Każde ujęcie: ekran (adres), przygotowanie (rozwinięcie, przewinięcie, pokazanie akcji wiersza), zasłonięcie danych osobowych, ramki z numerami, kadr.
3. Uruchamiaj po jednym albo po kilka (`--tylko 03-edytor,04-media`) i **obejrzyj każdy plik** (Read na .jpg), zanim przejdziesz dalej. Sprawdź: czy ramka obejmuje właściwy element, czy numer nie zasłania napisu, czy nie widać prawdziwych danych osobowych, czy dół nie jest pusty.

Zasady:
- Najwyżej 3-4 ramki na zrzucie. Numeracja od 1 na każdym zrzucie, w kolejności czynności.
- Zasłaniaj e-maile, nazwiska, telefony i treść zgłoszeń przez `z.zaslon` (nakłada prostokąt z przykładowym tekstem). Niczego nie wpisuj w prawdziwe pola.
- Niczego nie zapisuj, nie publikuj i nie usuwaj podczas zrzutów. Ramki się nakłada, nie klika.
- Kadruj do tego, co ważne: `obszar` (fragment ekranu) albo `doDolu` (zrzut kończy się na dole treści).
- Okno 1280×800 przy skali 2 daje ostre zrzuty na wydruku. Nie zmieniaj tego bez powodu.

Ściąga API (`const z = await start({ adres, katalog })`):

```js
await z.zaloguj(login, haslo, { zapiszSesje: 'sesja.json' }); // sesja = ciasteczka logowania, trzymaj poza repo i usuń po pracy
await z.idz('/wp-admin/edit.php?post_type=page', { czekajNa: '.wp-list-table', ukryjKomunikaty: true });
await z.pokazAkcjeWiersza('#the-list tr:first-child');       // Edytuj | Szybka edycja | Kosz
await z.przewin('#element');                                // przewijaj PRZED oznaczaniem
await z.zaslon('#the-list .column-email a', ['anna@example.com', 'jan@example.com']);
await z.oznacz('.page-title-action', 1, { gdzie: 'prawo' }); // lewo-gora (domyślnie), prawo-gora, lewo, prawo, gora, dol, lewo-dol, prawo-dol
await z.oznacz(z.ramka().locator('h1').first(), 2);          // element w ramce edytora bloków
await z.zdjecie('02-strony', { doDolu: '.wrap' });           // albo { obszar: '#login', zapas: 40 }
await z.zakoncz();
```

`start()` od razu blokuje autozapis i heartbeat (żeby samo otwarcie edytora nie zapisało rewizji) i akceptuje pytanie "Opuścić stronę?". Opcje `start`: `szer`, `wys`, `skala`, `jezyk`, `sesja` (plik sesji z `zapiszSesje`), `bezGlowy: false` (widoczna przeglądarka, np. do ręcznego logowania przy 2FA), `sciezkaChromium`.

### 4. Treść

Skopiuj `szablony/tresc-szablon.js`. Plik treści eksportuje funkcję, która dostaje klocki i zwraca `{ meta, tresc }`:

```js
module.exports = ({ H1, H2, P, kroki, punkty, rys, ramka, tabela, wyroznienie }) => ({
  meta: { tytul, strona, podtytul, panel, stan, naglowek, logo: 'logo.png', logoOpis, kolory: { glowny: '1F4493', akcent: '049899' } },
  tresc: [
    H1('Produkty'),                       // rozdział, zawsze od nowej strony, trafia do spisu treści
    H2('Dodawanie produktu'),             // śródtytuł; H2('...', { nowaStrona: true }) przed dużą tabelą
    rys('05-produkt-nowy', 'Nowy produkt: nazwa (1) i zapis (2)', 540), // plik bez rozszerzenia, podpis, szerokość
    kroki(['Kliknij **Dodaj produkt**.', 'Wpisz nazwę (1).', 'Kliknij **Opublikuj** (2).']),
    ramka('uwaga', 'Ważne:', 'Zmiana jest widoczna od razu.'), // albo ramka('rada', 'Wskazówka:', ...)
  ],
});
```

Znaczniki w tekstach: `**pogrubienie**` i `(1)` (czerwony, pogrubiony numer jak na zrzucie). `tabela({ kolumny, szerokosci, grupy: [{ tytul, dopisek, wiersze }] })` albo z samymi `wiersze`; szerokości w twipach, razem 9638. `punkty([...])` to wyliczenie bez numerów, `wyroznienie('...')` to żółte pole do uzupełnienia. Kolory w `meta.kolory` dobierz do logo klienta (szesnastkowo, bez #).

Styl:
- Po polsku, w drugiej osobie ("kliknij", "wpisz"), krótkie zdania. Bez wstępów i podsumowań.
- **Tylko dywiz "-".** Nigdy pauza, półpauza ani minus (`zbuduj.js` ostrzega). Zamiast pauzy przebuduj zdanie: przecinek, dwukropek, kropka albo nawias.
- Nazwy przycisków, pól i pozycji menu dokładnie jak w panelu, pogrubione. Ścieżki menu ze strzałką: **Wygląd → Menu**.
- Rysunek stoi przed krokami, które opisuje: czytelnik najpierw widzi ekran, potem czyta, co kliknąć.
- Numer w tekście musi pasować do ramki na zrzucie. Po każdej zmianie zrzutu sprawdź tekst.
- Ramka `uwaga` tylko przy realnym ryzyku (utrata danych, zmiana od razu publiczna, aktualizacje). `rada` przy skrótach i dobrych nawykach. Najwyżej jedna, dwie ramki na rozdział.
- Konkrety zamiast ogólników: wymiary zdjęć w pikselach, 30 dni w koszu, gdzie dokładnie przyjdzie mail.
- Niczego nie zmyślaj. Każda nazwa przycisku ma być widoczna na zrzucie albo sprawdzona w panelu. Czego nie wiesz, oznacz `wyroznienie`.

### 5. Skład i kontrola

```bash
node skrypty/zbuduj.js tresc.js zrzuty wynik/Instrukcja   # wynik/Instrukcja.docx i wynik/Instrukcja.md
bash skrypty/podglad.sh wynik/Instrukcja.docx             # wynik/Instrukcja.pdf i arkusze wynik/podglad/arkusz-NN.jpg
```

Obejrzyj każdy arkusz (Read na .jpg; 8 stron na arkuszu). Szukaj: prawie pustych stron, rysunku oderwanego od tekstu, pojedynczego kroku przeniesionego na następną stronę, tabeli przeciętej stroną, za dużego albo za małego rysunku. Sposoby naprawy są w `odniesienia/lekcje.md` (część "Skład"). Popraw `szer` rysunków albo kolejność i buduj ponownie, aż będzie czysto. Na koniec sprawdź tekst: `pandoc -t plain wynik/Instrukcja.docx | less`. Przy poprawkach do gotowej instrukcji porównaj tekst przed i po (`diff`), żeby nic nie zmieniło się przypadkiem.

### 6. Sprzątanie po zrzutach

- Usuń tymczasowe konto albo powiedz użytkownikowi, że trzeba to zrobić.
- Sprawdź, czy nie zostały autozapisy, szkice ani blokady edycji z sesji zrzutów.
- Usuń plik sesji (`zapiszSesje`) i hasła z plików roboczych.
- Jeśli coś na stronie zmieniałeś (nie powinieneś), wyczyść pamięć podręczną i powiedz o tym.

### 7. Oddanie

- `.docx` jako główny plik, `.pdf` do wysłania mailem, `.md` z katalogiem zrzutów do bazy wiedzy (np. projekt w Claude, który ma odpowiadać zespołowi klienta na pytania o stronę).
- Zachowaj źródła: plik treści, zrzuty i skrypt zrzutów. Po zmianach na stronie wystarczy podmienić zrzut, poprawić tekst i zbudować od nowa.
- W odpowiedzi napisz krótko: ile rozdziałów i stron, co trzeba uzupełnić (wyróżnienia), co zauważyłeś na stronie przy okazji.
