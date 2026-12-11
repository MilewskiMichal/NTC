# Lista ujęć wzorcowej instrukcji (NTC Andar)

Strona firmowa z własnym motywem: uproszczone menu panelu (ekran **Treści strony**), produkty jako własny typ treści (`ntc_product`, kategorie `ntc_product_cat`), angielskie wersje stron jako osobny typ (`ntc_en`), zapytania z formularzy zapisywane w panelu (`ntc_zapytanie`), kopie w WPvivid, pamięć podręczna LiteSpeed. Panel po polsku, WordPress 7.1.

Pliki oznaczone gwiazdką (*) są w `zrzuty/` obok. Pozostałe są tylko w pełnym źródle projektu. Szerokość to parametr `szer` w `rys()` (pusta = domyślne 580).

| Plik | Ekran | Ramki i numery | Kadr, zasłony, szerokość |
|---|---|---|---|
| 01-logowanie * | `/wp-login.php` | (1) formularz z polami i przyciskiem, (2) Nie pamiętasz hasła? | wycięta ramka logowania, 260 |
| 02-tresci-strony * | `/wp-admin/admin.php?page=ntc-tresci` (ekran motywu) | (1) uproszczone menu, (2) Dodaj stronę, (3) Edytuj wersję polską, (4) Edytuj wersję angielską | górna część ekranu, 540 |
| 03-pelne-menu | to samo po kliknięciu Pokaż pełne menu | (1) Uprość menu, (2) Kokpit, (3) Wtyczki, (4) Użytkownicy | wąski pas z menu, 240 |
| 04-edytor | edytor bloków strony głównej | (1) pasek "Edytujesz polską wersję", (2) Zapisz, (3) podgląd, (4) panel ustawień, (5) Wersje | cały ekran |
| 05-edycja-tekstu * | edytor, zaznaczony nagłówek sekcji | (1) tekst nagłówka, (2) pasek narzędzi bloku | cały ekran; nagłówek kliknięty w ramce edytora |
| 06-zdjecie-w-bloku | edytor, sekcja ze zdjęciem | (1) Zmień zdjęcie, (2) panel opisu i kadrowania | cały ekran |
| 07-przycisk * | edytor, zaznaczony przycisk | (1) przycisk, (2) okno wyboru adresu | cały ekran |
| 08-rewizje | `/wp-admin/revision.php?revision=...` | (1) suwak wersji, (2) Przywróć wybraną wersję | 520 |
| 09-wersja-angielska | edytor angielskiej wersji (`ntc_en`) | (1) żółty pasek "Edytujesz angielską wersję" | cały ekran |
| 10-media | `/wp-admin/upload.php` (siatka) | (1) Dodaj plik mediów, (2) szukaj | cały ekran |
| 11-media-szczegoly | okno szczegółów pliku | (1) opis PL, (2) opis EN | okno szczegółów |
| 12-produkty-lista | `/wp-admin/edit.php?post_type=ntc_product` | (1) Dodaj produkt, (2) filtr kategorii, (3) szukaj, (4) Edytuj, (5) Przenieś do kosza | akcje wiersza pokazane na stałe |
| 13-produkty-filtr * | lista produktów zawężona do kategorii | (1) wybrana kategoria, (2) Przefiltruj | `doDolu` tabeli |
| 14-produkt-formularz | edycja produktu | (1) nazwa, (2) dane substancji, (3) kategorie, (4) kolejność, (5) Aktualizuj, (6) Przenieś do kosza | cały ekran |
| 15-produkt-pola-en | metabox produktu, pola angielskie | (1) pierwsze pole EN | wycinek metaboxu, 400 |
| 16-produkt-nowy | `/wp-admin/post-new.php?post_type=ntc_product` | (1) nazwa, (2) kategorie, (3) Zapisz szkic, (4) Opublikuj | cały ekran |
| 17-produkty-kosz * | `/wp-admin/edit.php?post_status=trash&post_type=ntc_product` | (1) Kosz, (2) Przywróć, (3) Usuń na zawsze | produkt testowy w koszu, `doDolu` |
| 18-kategorie | `/wp-admin/edit-tags.php?taxonomy=ntc_product_cat&post_type=ntc_product` | (1) formularz dodawania, (2) lista kategorii | cały ekran |
| 19-tabela-na-stronie | strona publiczna `/oferta/laktoferyna/` | (1) nagłówki kolumn | wycinek tabeli, 640 |
| 20-wpisy | `/wp-admin/edit.php` | (1) Dodaj wpis | cały ekran |
| 21-wpis-edytor | edytor wpisu | (1) obrazek wyróżniający | cały ekran |
| 22-zapytania * | `/wp-admin/edit.php?post_type=ntc_zapytanie` | (1) zgłoszenie, (2) kolumna Mail do firmy | **zasłonięte** nazwiska, e-maile, telefony; w podpisie "(dane przykładowe)" |
| 23-zapytanie-szczegoly | szczegóły zgłoszenia | (1) treść zgłoszenia, (2) Odpowiedz klientowi | **zasłonięte** wszystkie dane, także tytuł |
| 24-dostosuj | `/wp-admin/customize.php` | (1) dane firmowe, (2) stopka, (3) formularze | panel boczny z kawałkiem podglądu, 540 |
| 25-dostosuj-formularze * | Dostosuj → NTC - Formularze | (1) tematy zapytania, (2) adresy zgłoszeń, (3) nadawca maili, (4) Opublikuj | jak wyżej, 540 |
| 26-menu * | `/wp-admin/nav-menus.php` | (1) pozycja menu, (2) etykieta angielska, (3) Zapisz menu | rozwinięta pozycja |
| 27-aktualizacje | `/wp-admin/update-core.php` | (1) obecna wersja, (2) Zaktualizuj wtyczki | `doDolu`, 470 |
| 28-wtyczki | `/wp-admin/plugins.php` | (1) Wtyczki w menu, (2) Włącz automatyczne aktualizacje | `doDolu` tabeli |
| 29-kopia-zapasowa | `/wp-admin/admin.php?page=WPvivid` | (1) Utwórz kopię | cały ekran |
| 30-pamiec-podreczna * | dowolny ekran, rozwinięte menu LiteSpeed na pasku | (1) ikona LiteSpeed, (2) Opróżnij wszystko | górna część ekranu; menu rozwinięte najechaniem |
| 31-uzytkownicy | `/wp-admin/users.php` | (1) Dodaj użytkownika, (2) kolumna Rola | `doDolu` tabeli |
| 32-nowy-uzytkownik | `/wp-admin/user-new.php` | (1) nazwa, (2) e-mail, (3) rola, (4) Dodaj użytkownika | `doDolu` formularza, 520 |
| 33-haslo | `/wp-admin/profile.php`, przewinięty | (1) Ustaw nowe hasło | przewinięcie do sekcji haseł |
| 34-pasek-na-stronie | strona publiczna po zalogowaniu | (1) Edytuj wersję polską, (2) Edytuj wersję angielską | górny pas strony; menu paska rozwinięte |

## Co z tego wynika dla nowej instrukcji

- 34 zrzuty na 14 rozdziałów to dobra gęstość. Rozdziały bez zrzutów (Zanim zaczniesz, Słowniczek) są krótkie.
- Ekrany własne motywu (02, 03, 09, 24, 25) i własne typy treści (12-19, 22-23) to połowa zrzutów. Na nich klient najczęściej się gubi, bo nie zna ich z innych stron.
- Zrzuty 31 i 04, 08, 11 pokazują prawdziwe nazwiska i e-maile kont. W instrukcji tylko dla klienta to dopuszczalne, w materiałach pokazywanych szerzej trzeba je zasłonić.
