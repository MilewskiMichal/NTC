# Przekazanie projektu: strona NTC Andar

Stan na 11 grudnia 2026 r. Dokument dla osoby albo modelu, który przejmuje dalszą pracę nad stroną www.ntcandar.com.pl. Haseł tu nie ma i nie powinno ich tu być: lista dostępów do uzupełnienia jest w `dostepy-wzor.md`.

## W skrócie

1. Strona firmowa NTC ANDAR Sp. z o.o. (dystrybucja substancji czynnych, probiotyków, laktoferyny, białek mleka). WordPress 7.1 z własnym motywem `ntc-andar`, dwie wersje językowe (PL i EN), katalog 278 produktów w tabelach.
2. **Produkcja** działa od 8.11.2026 na hostingu klienta (Kru.pl). **Staging** jest na hostingu wykonawcy (Hostido). Repozytorium jest źródłem prawdy dla kodu.
3. Motyw jest w `ntc-andar/`, wtyczka wdrożeniowa w `ntc-deploy/` (tylko na stagingu), skrypty w `tools/`.
4. Na produkcję wgrywa się paczkę ZIP motywu przez kokpit (wtyczki wdrożeniowej tam nie ma), potem czyści pamięć podręczną LiteSpeed.
5. Hasła i klucze z poprzedniej maszyny przepadły (były tylko w `tools/.env`, celowo poza repozytorium). Trzeba założyć nowe: hasło aplikacji w WordPressie i odczytać klucz wdrożeniowy z `wp-config.php` stagingu.
6. Klient dostał instrukcję obsługi (Word, 34 strony): `dokumentacja/Instrukcja obslugi strony NTC Andar.docx`, źródło w `dokumentacja/instrukcja-zrodla/`.
7. Otwarte sprawy są niżej. Najważniejsze: włączyć automatyczne kopie zapasowe, sprawdzić dostarczanie maili z formularzy, uzupełnić kontakt opiekuna w instrukcji.
8. **Nie odbieraj dostępów i nie zmieniaj haseł**, dopóki właściciel projektu nie powie, że praca jest skończona. Lista porządków na koniec jest w ostatniej części.

## Środowiska

| Co | Gdzie | Uwagi |
|---|---|---|
| Produkcja | https://www.ntcandar.com.pl, panel `/wp-admin` | hosting Kru.pl, serwer node12.kru.pl, panel DirectAdmin, serwer WWW LiteSpeed, PHP 8.3, WordPress 7.1.5 |
| Wtyczki na produkcji | LiteSpeed Cache 7.9.3, WPvivid Backup 0.9.139 | tylko te dwie; NTC Deploy i Duplicator usunięte po przeniesieniu |
| Staging | https://ntc-strona.salescons.pl | hosting Hostido; tu jest wtyczka NTC Deploy 1.4.0 i stała `NTC_DEPLOY_KEY` w `wp-config.php`; może mieć starszy motyw niż produkcja |
| Domena i DNS | nazwa.pl (domena ntcandar.com.pl) | rekord TXT `ntcstrona._domainkey` (DKIM maili ze strony) działa i jest sprawdzony |
| Poczta firmy | Microsoft 365 | skrzynki firmowe, m.in. biuro@; maile ze strony wysyła serwer Kru.pl |
| Kod | GitHub `MilewskiMichal/NTC`, gałąź `claude/salescons-url-review-pkmi57` | cała praca jest na tej gałęzi, bez pull requestów |

Konta WordPressa na produkcji (stan na 23.11.2026): `admin`, `claude` (konto robocze właściciela projektu), konto klienta (Marcin Gerejczyk, administrator) i `redakcja` (rola Autor, podpis wpisów na blogu).

Zapora hostingu Kru.pl odrzuca trasę `/wp-json/batch/v1` (403) i potrafi zerwać połączenie przy większych wysyłkach. Operacje przez REST rób pojedynczo, z przerwami i ponawianiem, a po wgraniu plików sprawdzaj, czy na serwerze jest nowa wersja.

## Historia w pigułce

- **wrzesień 2026**: odtworzenie motywu i wtyczki z serwera stagingu (kopia robocza przepadła razem z kontenerem sesji), treści od klienta, pełna wersja angielska, poprawki z uwag klienta z 14.09 i 1.10.
- **6.11**: edycja zdjęć i przycisków w samych blokach, ekran **Treści strony** (PL i EN w jednym miejscu), uproszczone menu kokpitu.
- **8.11**: przeniesienie stagingu na hosting klienta (WPvivid), 301 ze starych adresów, indeksowanie włączone, formularze naprawdę wysyłają i zapisują zgłoszenia.
- **9-10.11**: podpis DKIM w WordPressie, LiteSpeed Cache ze znacznikiem produktów, pozycje z makiety tylko do pustego katalogu, potwierdzenie dla osoby wysyłającej formularz.
- **13.11**: ikona strony (favicon) z uproszczonego logo klienta.
- **23-24.11**: filtr kategorii na liście produktów, porządki w formularzu produktu, instrukcja obsługi dla klienta.
- **11.12**: eksport: skill do instrukcji, pakiet wiedzy, ten dokument.

Opisy commitów są szczegółowe i tłumaczą powody zmian: `git log` to drugie po tym dokumencie źródło wiedzy.

## Jak zbudowany jest motyw

Szczegóły są w `ntc-andar/README.md`. Dwie jego części są nieaktualne: "Dwujęzyczność" (serwis działa bez Polylanga, patrz niżej) i "Zostało do ustalenia z klientem" (mapa jest już osadzona, a logotypy partnerów wymienne w edytorze).

| Plik w `ntc-andar/inc/` | Co robi |
|---|---|
| `blocks.php` | definicje bloków "NTC - ..." i ich renderowanie w PHP |
| `patterns.php` | gotowe układy stron z treścią startową |
| `post-types.php` | produkty (`ntc_product`), kategorie (`ntc_product_cat`), ramka "Dane substancji" z polami PL i EN, znacznik pamięci `ntc_produkty`, filtr kategorii na liście |
| `tlumaczenia.php` | wersje angielskie stron i wpisów jako osobne wpisy `ntc_en`, powiązane polem `_ntc_en_id`; język w adresie `?lang=en` |
| `kokpit.php` | ekran **Treści strony** (`admin.php?page=ntc-tresci`), uproszczone menu (przełącznik osobno dla każdego użytkownika), pasek języka w edytorze |
| `zapytania.php` | formularze: trasa REST `ntc/v1/zapytanie`, zapis w **Zapytaniach** (`ntc_zapytanie`), mail do firmy, potwierdzenie dla nadawcy, podpis DKIM |
| `forms.php` | dwa warianty formularza |
| `customizer.php` | **Dostosuj**: NTC - Dane firmowe, NTC - Stopka, NTC - Formularze |
| `przekierowania.php` | 301 ze starej strony (Avada + Polylang) na nowe adresy |
| `demo-content.php` | 20 pozycji z makiety, wstawiane tylko do pustego katalogu |
| `ikona.php` | favicon z `assets/favicon/` (pierwszeństwo ma ikona z Dostosuj) |
| `typografia.php` | mikrotypografia: twarde spacje po krótkich wyrazach, sieroty |
| `autor.php`, `blog.php` | podpis autora pod wpisami, widoki bloga |
| `i18n.php`, `strings-pl.php`, `strings-en.php` | napisy interfejsu i maili w obu językach |
| `polylang.php` | integracja z Polylangiem; wtyczka nie jest zainstalowana, kod czeka na wypadek zmiany decyzji |
| `helpers.php` | adresy podstron, obrazki, ikony SVG, dane firmy |

Tabele w ofercie buduje blok "NTC - Kategoria oferty". Każda kategoria ma inne kolumny (atrybuty `columns` i `colLabels` bloku), a część pól produktu pokazuje się pod inną nazwą, np. przy laktoferynie pole **Nr CAS** wypełnia kolumnę **Jakość**. Pełna mapa pól jest w instrukcji klienta (rozdz. 5) i w `dokumentacja/instrukcja-zrodla/tresc.js` (stała `MAPA`).

Kategoria "Bakterie i drożdże Unique" istnieje, ale nie ma produktów ani sekcji na żadnej stronie.

## Ważne decyzje i ich powody

- **Bloki renderowane w PHP.** Poprawka w kodzie działa od razu na wszystkich zapisanych stronach, bez migracji treści.
- **`editor.js` bez JSX i bez kroku budowania.** Motyw wgrywa się jako zwykły ZIP, bez `node_modules`.
- **Font Barlow w motywie, nie z Google Fonts.** Pobieranie z Google przekazuje IP odwiedzającego stronie trzeciej (RODO).
- **Wersja angielska bez Polylanga.** Osobne wpisy `ntc_en` edytowane w tym samym kokpicie, bez dodatkowej wtyczki. Produkty mają pola EN w formularzu. Skrypt `tools/tresc/en_wgraj.py` zbudował pierwsze wersje EN; **nie uruchamiaj go ponownie**, bo nadpisze ręczne poprawki.
- **Formularze bez nonce.** Strony siedzą w pamięci LiteSpeed, więc nonce by wygasał. Przed spamem chronią pole-pułapka, podpisany znacznik, minimalny czas wypełniania i limit 5 zgłoszeń na 10 minut z jednego IP. Potwierdzenia do nadawcy: najwyżej 3 na dobę na jeden adres, bez linków.
- **DKIM podpisuje WordPress.** Poczta domeny jest w Microsoft 365, a maile z formularzy wysyła serwer hostingu. Klucz prywatny jest w bazie (opcje `ntc_dkim_selektor`, `ntc_dkim_klucz`), nie w repozytorium. Podpis włącza się sam, gdy rekord `<selektor>._domainkey` jest w DNS (sprawdzane co kwadrans). FluentSMTP został usunięty.
- **LiteSpeed Cache ze znacznikiem `ntc_produkty`.** Wtyczka nie czyści stron przy zmianie produktu (typ niepubliczny), więc robi to motyw: zapis, kosz, usunięcie i zmiana kategorii czyszczą tylko strony z tabelami. Na produkcji reguły LSCACHE w `.htaccess` zapisują ustawienia wtyczki: bez nich nic się nie cache'owało.
- **Dane z makiety tylko do pustego katalogu.** Kiedyś dosypały się między prawdziwe produkty i trafiły na stronę klienta.
- **Uproszczone menu kokpitu.** Klient widzi tylko to, czego używa. Pełne menu włącza się ostatnią pozycją, osobno dla każdego konta.
- **Przekierowania w motywie, nie w `.htaccess`.** Zamknięta lista starych adresów z mapy starej strony, idzie przed zgadywaniem adresów przez WordPressa.
- **Minimum wtyczek, żadnych płatnych.** Na produkcji są dwie. Każda nowa wtyczka (zwłaszcza do budowania stron, SEO, pamięci podręcznej) może się gryźć z motywem i z LiteSpeed.

## Jak wdrażać zmiany

### Przed wdrożeniem

```bash
for f in $(find ntc-andar ntc-deploy -name '*.php'); do php -l "$f" >/dev/null || echo "BŁĄD: $f"; done
for f in ntc-andar/assets/js/*.js; do node --check "$f"; done
```

### Staging (skrypt)

`tools/deploy.sh` pakuje katalog motywu i wysyła go do wtyczki NTC Deploy (`/wp-json/ntc-deploy/v1/push`). Wtyczka rozpakowuje paczkę obok, sprawdza ją, robi kopię poprzedniej wersji (`wp-content/upgrade/ntc-backups/`) i dopiero wtedy podmienia katalog.

```bash
cp tools/.env.przyklad tools/.env    # uzupełnij: NTC_SITE, NTC_USER, NTC_APP_PASS, NTC_DEPLOY_KEY
bash tools/deploy.sh --dry-run        # raport różnic
bash tools/deploy.sh                  # motyw
bash tools/deploy.sh --target ntc-deploy
```

Trasy wtyczki (wszystkie wymagają hasła aplikacji administratora i nagłówka `X-NTC-Deploy-Key`): `GET /status`, `POST /push`, `/rollback` (przywraca ostatnią kopię), `/batch` (wsadowe operacje na treści: strony, produkty, kategorie, kosz, menu, opcje, meta użytkownika), `/fetch-media`, `/run` (tylko zadania danych z makiety). Bez stałej `NTC_DEPLOY_KEY` w `wp-config.php` trasy w ogóle się nie rejestrują.

### Produkcja (ręcznie albo skryptem w przeglądarce)

1. Kopia zapasowa w WPvivid (**WPvivid Backup → Utwórz kopię**).
2. Paczka: `cd` do katalogu repozytorium, potem `zip -r ntc-andar.zip ntc-andar -x '*.DS_Store'`.
3. **Wygląd → Motywy → Dodaj nowy → Wyślij motyw**, wybierz ZIP i potwierdź zastąpienie zainstalowanej wersji wysłaną (WordPress pokaże porównanie wersji i przycisk zastąpienia).
4. Sprawdź, czy na serwerze jest nowa wersja: porównaj np. `https://www.ntcandar.com.pl/wp-content/themes/ntc-andar/README.md` (albo inny zmieniony plik) z repozytorium.
5. Wyczyść pamięć podręczną: pasek u góry → LiteSpeed → **Opróżnij wszystko**.
6. Sprawdź: stronę główną PL i EN (`?lang=en`), jedną tabelę produktów, formularz (bez wysyłania albo z testowym zgłoszeniem, które potem usuniesz).

Wcześniej robił to skrypt Playwright (tymczasowe konto administratora przez REST, logowanie, wgranie ZIP, kontrola skrótu README, czyszczenie cache, usunięcie konta na końcu). Skrypt był w katalogu roboczym sesji i przepadł. Jeśli wdrożeń będzie dużo, warto go odtworzyć i trzymać w `tools/`.

### Treści

Skrypty w `tools/tresc/` to głównie jednorazowe importy z września i listopada (ich pliki wejściowe od klienta nie są w repozytorium). Do ponownego użycia nadaje się `api.py` (REST z hasłem aplikacji; wsad przez NTC Deploy działa tylko na stagingu) i `bloki.py`. Drobne zmiany treści na produkcji rób w edytorze albo przez REST, nie wsadem.

## Otwarte sprawy

| Sprawa | Co zrobić |
|---|---|
| Kopie automatyczne wyłączone | WPvivid → Harmonogram: kopia co tydzień, najlepiej z zapisem poza serwerem. Zgoda klienta na miejsce przechowywania. |
| Aktualizacja WPvivid | 23.11 czekała wersja 0.9.140. Przed aktualizacjami zawsze kopia. |
| Dostarczanie maili | Zrobić prawdziwy test formularza: czy mail dochodzi na biuro@, czy potwierdzenie dochodzi do nadawcy, czy w nagłówkach jest `dkim=pass`. Jeśli mail do firmy nie dochodzi, w DirectAdmin (Kru.pl) wyłączyć "Local Mail Server" dla domeny, bo serwer próbuje doręczać lokalnie zamiast do Microsoft 365. Sprawdzić też rekord DMARC. |
| Kontakt w instrukcji | Rozdz. 14 instrukcji ma pole "[uzupełnić: imię i nazwisko, e-mail, telefon]". Po uzupełnieniu przebudować Word, PDF i plik do projektu Claude. |
| Autozapis na "Probiotyki i postbiotyki" | Strona ID 623 ma autozapis ID 925 z konta `claude` z 6.11.2026. Nie był ruszany, bo może zawierać czyjeś niezapisane zmiany. Przejrzeć i przywrócić albo odrzucić. |
| Stary motyw i wtyczki | Po przeniesieniu było do sprawdzenia, czy na serwerze nie zostały pliki starej strony (motyw Avada, stare wtyczki). Usunąć, jeśli są. |
| Licencje zdjęć | We wrześniu część zdjęć z wizualizacji była podglądami ze znakami wodnymi (klient chciał zobaczyć całość przed zakupem). Ustalić, czy licencje są kupione i pliki podmienione. |
| Biblioteka sekcji | Zaplanowane, nierozpoczęte: wzorce pojedynczych sekcji z przykładową treścią (kategoria "NTC - sekcje"), układy startowe dla nowej strony, style zwykłych bloków WordPressa w stylu strony, ukrycie bloków, których nie da się dopasować. |
| Favicon w ciemnym motywie | Opcjonalnie wariant ikony dla ciemnego paska przeglądarki. |
| README | Poprawić nieaktualne części `ntc-andar/README.md` (Dwujęzyczność, Zostało do ustalenia). |
| Zrzut kont w instrukcji | Rys. 32 w instrukcji pokazuje listę kont z adresami e-mail. Po porządkach z kontami będzie nieaktualny. |

## Porządki na koniec projektu

Tylko na wyraźne polecenie właściciela projektu ("zmiana haseł na później, jeszcze będziemy pracować").

- [ ] Unieważnić wszystkie hasła aplikacji (Profil → Hasła aplikacji) na produkcji i stagingu, także te z utraconego pliku `.env`.
- [ ] Usunąć albo zdegradować konto `claude` i inne konta robocze; treści przypisać innemu użytkownikowi.
- [ ] Zastąpić konto o loginie `admin` imiennymi kontami (popularny cel ataków).
- [ ] Staging: wyłączyć NTC Deploy i usunąć `NTC_DEPLOY_KEY` z `wp-config.php` (albo wyłączyć cały staging; na pewno bez indeksowania).
- [ ] Zmienić hasła udostępnione na czas projektu: konta WordPressa, DirectAdmin, FTP, phpMyAdmin, nazwa.pl.
- [ ] Usunąć `tools/.env` i pliki sesji ze wszystkich maszyn.
- [ ] Zostawić: klucz DKIM w bazie, WPvivid z harmonogramem, LiteSpeed Cache.

## Zasady pracy ustalone z właścicielem projektu

- Komunikacja i teksty po polsku. W tekstach tylko dywiz "-", nigdy pauza ani półpauza.
- Praca na gałęzi `claude/salescons-url-review-pkmi57`. Pull request tylko na prośbę.
- Hasła i klucze tylko w `tools/.env` (jest w `.gitignore`) albo w menedżerze haseł. Nigdy w commitach, w dokumentach i w czacie.
- Nie odbierać dostępów i nie zmieniać haseł bez polecenia.
- Na produkcji niczego nie usuwać na ślepo: najpierw sprawdzić, czego dotyczy (autozapisy, szkice, konta). Przy zrzutach ekranu nic nie zapisywać, a tymczasowe konta usuwać po pracy.
- Prywatnego adresu e-mail właściciela nie wysyłać do zewnętrznych usług.
- Większe zmiany najpierw na stagingu. Po każdym wdrożeniu na produkcję czyszczenie LiteSpeed i szybki test PL, EN, tabel i formularza.

## Jak zacząć w nowej sesji

1. Sklonuj repozytorium i przejdź na gałąź `claude/salescons-url-review-pkmi57`. Plik `CLAUDE.md` w katalogu głównym wczyta się sam w Claude Code.
2. Poproś właściciela projektu o dostępy z `dostepy-wzor.md`. Minimum do pracy z kodem: nowe hasło aplikacji (Profil → Hasła aplikacji, osobno na stagingu i produkcji) i klucz `NTC_DEPLOY_KEY` odczytany z `wp-config.php` stagingu.
3. Zapisz je w `tools/.env` (wzór: `tools/.env.przyklad`).
4. Środowisko musi przepuszczać ruch do `ntc-strona.salescons.pl` i `www.ntcandar.com.pl` (w Claude Code w chmurze: ustawienia sieci środowiska).
5. Sprawdź dostęp:

```bash
set -a; . tools/.env; set +a
curl -s -u "$NTC_USER:$NTC_APP_PASS" "$NTC_SITE/wp-json/wp/v2/users/me?context=edit" | head -c 300
curl -s -u "$NTC_USER:$NTC_APP_PASS" -H "X-NTC-Deploy-Key: $NTC_DEPLOY_KEY" "$NTC_SITE/wp-json/ntc-deploy/v1/status" | head -c 300   # tylko staging
```

6. Przeczytaj `ntc-andar/README.md` i `git log`, potem otwarte sprawy z tego dokumentu.

## Pozostałe materiały

- `dokumentacja/Instrukcja obslugi strony NTC Andar.docx` i `.pdf`: instrukcja dla klienta.
- `dokumentacja/instrukcja-zrodla/`: źródło instrukcji (treść w `tresc.js`, 34 zrzuty). Budowa: skrypty z `eksport/instrukcja-wordpress/skrypty/`.
- `eksport/instrukcja-wordpress/`: skill do robienia takich instrukcji dla innych stron.
- `eksport/wiedza-ntc-andar/`: pakiet do projektu Claude, który odpowiada zespołowi klienta na pytania o obsługę strony.
