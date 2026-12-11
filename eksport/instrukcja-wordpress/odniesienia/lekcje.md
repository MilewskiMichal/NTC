# Lekcje z wcześniejszych instrukcji

Rzeczy, które wyszły w praktyce. Każda kosztowała kiedyś poprawki.

## Zrzuty

**Autozapis i rewizje.** Samo otwarcie edytora bloków uruchamia heartbeat i autozapis. Jeśli coś w edytorze się zmieni (choćby zasłonięty tytuł), WordPress zapisze autozapis, który potem straszy redaktora komunikatem "Istnieje automatycznie zapisana wersja tej strony, nowsza niż poniższa". `start()` blokuje to od pierwszego żądania (`blokujAutozapis: true`). Nie wyłączaj tego. Gdy autozapis już istnieje z wcześniejszej sesji, nie przywracaj go i nie usuwaj na własną rękę: zgłoś użytkownikowi, której strony dotyczy.

**Nigdy nie wpisuj w pola.** Zasłanianie przez `fill()` w polu tytułu albo w formularzu zmienia stan edytora, a wyjście z ekranu wywołuje pytanie "Opuścić stronę?". `z.zaslon` nakłada prostokąt na wierzch i nie dotyka pól. Tak samo z ramkami: są osobną warstwą.

**Pytanie "Opuścić stronę?".** Pojawia się przy wychodzeniu z edytora, gdy edytor uważa, że coś zmieniono. `start()` akceptuje je automatycznie, a inne okna (alert, confirm) zamyka. Jeśli zrzut ma pokazać takie okno, zrób go ręcznie.

**Blokada edycji.** Gdy ktoś (albo poprzednia sesja skryptu) miał otwarty edytor, WordPress przez mniej więcej 150 sekund pokazuje innym "Ta strona jest obecnie edytowana". Odczekaj albo wróć do innego ujęcia. Nie klikaj "Przejmij" na produkcji.

**Okno powitalne edytora.** Pierwsze wejście konta do edytora bloków pokazuje "Witaj w edytorze blokowym". Zamknij je w `przygotuj` (przycisk z napisem "Zamknij"). Ustawienie zapisuje się dla konta, więc później już się nie pojawi. Tryb pełnoekranowy edytora też jest ustawieniem konta: zrzut ma pokazywać to, co zobaczy klient, więc nie zmieniaj go bez potrzeby.

**Menu i ustawienia są per użytkownik.** Własne motywy potrafią upraszczać menu panelu i zapamiętywać to dla każdego konta osobno. Ułożenie kolumn w tabelach, zwinięte panele w edytorze, liczba pozycji na stronie i język panelu też są zapisane przy koncie. Konto do zrzutów ma wyglądać jak konto klienta: sprawdź język (**Profil → Język**), menu i kolumny przed pierwszym ujęciem. Po pracy przywróć to, co zmieniłeś.

**Komunikaty na górze ekranu.** Powiadomienia o aktualizacjach i reklamy wtyczek zaśmiecają zrzuty i szybko się dezaktualizują. `idz(..., { ukryjKomunikaty: true })` chowa komunikaty nad treścią ekranu. Nie chowaj ich, gdy są tematem zrzutu (np. rozdział o aktualizacjach).

**Akcje wiersza.** Odnośniki Edytuj, Szybka edycja, Kosz pod nazwą w tabeli widać tylko po najechaniu myszą. `z.pokazAkcjeWiersza(wiersz)` pokazuje je na stałe na czas zrzutu.

**Kursor i podświetlenia.** Kursor nad elementem zostawia podświetlenie. `idz()` odsuwa mysz w prawy dolny róg; po `z.najedz()` zrób to sam przed zdjęciem, jeśli podświetlenie nie jest celem.

**Kolejność: przewiń, potem oznacz.** Ramki mają `position: fixed`. Przewinięcie po oznaczeniu rozjeżdża ramki z elementami. Najpierw `z.przewin`, potem `z.oznacz`, na końcu `z.zdjecie`.

**Ramka edytora bloków.** Treść strony w edytorze jest w `iframe[name="editor-canvas"]`. Elementy wskazuj przez `z.ramka().locator(...)`. Współrzędne z Playwrighta są liczone względem głównego okna, więc ramki i numery trafiają poprawnie także w iframe.

**Dostosuj (Customizer).** Ładuje się długo, bo po prawej jest podgląd strony w iframe: dawaj `czas: 60000`. Panel boczny ma stałą szerokość, więc zrzut całego ekranu to głównie podgląd. Zwykle lepiej wyciąć panel z kawałkiem podglądu (`obszar` jako prostokąt) albo dać szerokość rysunku 540.

**Puste doły.** Ekrany z krótką treścią mają pod spodem pustą szarą przestrzeń. `doDolu: '.wrap'` kończy zrzut na dole treści.

**Pamięć podręczna strony publicznej.** Zrzuty strony od frontu mogą pokazywać starą wersję, jeśli działa cache (LiteSpeed, WP Rocket, Cloudflare). Panel zwykle nie jest cachowany. Przed zrzutem frontu sprawdź, czy treść jest aktualna. Wyczyść cache tylko wtedy, gdy masz na to zgodę.

**Dane osobowe.** Zgłoszenia z formularzy, lista użytkowników i komentarze to prawdziwe dane. Zasłoń je wszystkie i dopisz w podpisie "(dane przykładowe)". Sprawdź też kolumny, które łatwo przeoczyć: e-mail w podglądzie, adres IP, treść wiadomości.

**Logowanie z 2FA albo captchą.** Automatyczne logowanie wtedy nie przejdzie. Uruchom `start({ bezGlowy: false })`, niech użytkownik zaloguje się ręcznie, zapisz sesję (`kontekst.storageState`) i dalej używaj `start({ sesja })`. Plik sesji to pełny dostęp do panelu: trzymaj go poza repozytorium i usuń po pracy.

**Pierwsze uruchomienie Playwrighta.** Jeśli Chromium jest zainstalowany w innym miejscu niż oczekuje Playwright, podaj `sciezkaChromium`. Nie instaluj drugiej wersji Playwrighta obok istniejącej.

## Treść

**Rysunek przed krokami.** Sekcja wygląda tak: śródtytuł, rysunek, kroki. Czytelnik najpierw widzi ekran, potem czyta, co kliknąć. Przy sekcji z krótkim wstępem dopuszczalne jest: śródtytuł, jedno zdanie, rysunek, kroki.

**Numery w tekście = numery na zrzucie.** Po każdej zmianie zrzutu (inna kolejność ramek) przejrzyj kroki. Podpis rysunku może powtarzać numery: "Lista zapytań: filtr (1) i szczegóły (2)".

**Jedna nazwa na jedną rzecz.** Jeśli w panelu jest "Wpisy", to w całej instrukcji "wpis", nie raz "artykuł", raz "post". Nazwy przycisków przepisuj z ekranu, razem z wielkością liter.

**Co redaktor zepsuje najczęściej.** Warto dać ramkę `uwaga` przy: aktualizacjach (kopia przed), usuwaniu plików z biblioteki mediów (usuwają się od razu, bez kosza), zmianie adresu strony (ustawienia ogólne), instalowaniu wtyczek na własną rękę, edycji wersji językowych (poprawka w jednej nie zmienia drugiej).

**Rozdział na koniec.** Słowniczek (kilka pojęć: kokpit, blok, wpis a strona, wtyczka, motyw, pamięć podręczna, kopia zapasowa) i kontakt do opiekuna technicznego. Jeśli kontaktu nie znasz, `wyroznienie('[uzupełnić: imię, telefon, e-mail opiekuna technicznego]')` i powiedz o tym użytkownikowi.

## Skład

**Każdy rozdział (H1) zaczyna się od nowej strony.** To celowe: rozdziały da się drukować osobno. Przez to krótki rozdział zajmuje całą stronę. Nie łącz rozdziałów na siłę, ale unikaj rozdziałów z jednym akapitem.

**Szerokość rysunków.** Domyślnie 580 px, pełna szerokość tekstu to około 640. Wąskie ekrany (logowanie, boczne menu, pojedynczy panel): 240-300. Ekrany z tabelą albo edytorem: 520-640. Wysokość jest ograniczona do 700 px (wyższe zrzuty są zmniejszane proporcjonalnie). Rysunek nigdy nie jest większy niż połowa pikseli zrzutu (zrzuty są w skali 2).

**Rysunek trzyma się z tekstem.** Akapit przed rysunkiem i akapit zakończony dwukropkiem trzymają się z tym, co po nich, a rysunek trzyma się z podpisem. Robi to silnik, nic nie ustawiasz. Jeśli rysunek i tak wyląduje sam na stronie, a poprzednia jest w połowie pusta, zmniejsz `szer` albo przesuń rysunek za pierwszy akapit.

**Prawie pusta strona albo jeden krok na następnej stronie.** Zmniejsz rysunek nad tym miejscem o 40-80 px albo skróć tekst. Zwykle wystarczy jedna z tych zmian. Buduj i oglądaj podgląd po każdej poprawce, bo przesunięcie w jednym miejscu przesuwa resztę rozdziału.

**Tabela na jednej stronie.** Duża tabela (np. mapowanie pól na kolumny) powinna zaczynać się na górze strony: `H2('...', { nowaStrona: true })`. Wiersz nagłówka powtarza się na kolejnych stronach, gdy tabela jest dłuższa niż strona.

**Spis treści.** To lista odnośników do rozdziałów (Ctrl + klik w Wordzie), bez numerów stron, więc nie trzeba go aktualizować w Wordzie. Tytuły rozdziałów niech będą krótkie: spis ma się zmieścić na jednej stronie.

**Kontrola na koniec.** `pandoc -t plain` daje sam tekst do przeczytania od początku do końca. Przy poprawkach porównaj tekst przed i po. Policz strony (`pdfinfo`) i rysunki, sprawdź, czy w treści nie ma pauz ani półpauz (zbuduj.js ostrzega), i czy żaden zrzut nie pokazuje prawdziwych danych osobowych.

**Plik Word.** `zbuduj.js` usuwa z archiwum .docx wpisy folderów (Word przy współdzieleniu w chmurze potrafi takiego pliku nie otworzyć). Jeśli przerabiasz .docx innym narzędziem, zrób to samo: `zip -d plik.docx '*/'`.
