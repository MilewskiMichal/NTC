# Instrukcja strony NTC Andar jako wiedza dla Claude

Pakiet do założenia projektu w Claude, który odpowiada zespołowi NTC Andar na pytania o obsługę strony www.ntcandar.com.pl ("jak dodać produkt", "gdzie zmienić adres, na który przychodzą zapytania", "co zrobić po nieudanej aktualizacji").

## Co jest w środku

| Plik | Do czego |
|---|---|
| `polecenie-projektu.md` | tekst do pola **Instrukcje projektu** (rola asystenta, zasady odpowiedzi, bezpieczeństwo) |
| `instrukcja-ntc-andar.md` | cała instrukcja jako tekst (14 rozdziałów, podpisy 34 rysunków) |
| `Instrukcja obslugi strony NTC Andar.pdf` | ta sama instrukcja ze zrzutami ekranu (34 strony) |
| `zrzuty/` | zrzuty ekranu, potrzebne tylko do oglądania pliku .md poza Claude |

W repozytorium PDF leży w `dokumentacja/`, a zrzuty w `dokumentacja/instrukcja-zrodla/zrzuty/`. Paczka .zip ma wszystko w jednym katalogu.

W pakiecie nie ma haseł ani informacji technicznych o serwerze. Tak ma zostać: z projektu korzystają osoby z zespołu klienta.

## Jak założyć projekt (claude.ai)

1. Wejdź w **Projects** (Projekty) i utwórz nowy projekt. Nazwa, np. **Strona NTC Andar - pomoc**.
2. W projekcie otwórz instrukcje projektu (**Project instructions**) i wklej tekst z `polecenie-projektu.md` (wszystko spod linii).
3. Do wiedzy projektu (**Project knowledge**) dodaj dwa pliki: `instrukcja-ntc-andar.md` i `Instrukcja obslugi strony NTC Andar.pdf`. Plik .md daje dokładny tekst, PDF pokazuje zrzuty ekranu.
4. Udostępnij projekt osobom z zespołu. Udostępnianie projektów działa w planach dla zespołów (Team, Enterprise). W planie indywidualnym każda osoba zakłada projekt u siebie z tych samych plików.

## Sprawdzenie po założeniu

Zadaj w projekcie kilka pytań i sprawdź, czy odpowiedź wskazuje właściwy rozdział:

| Pytanie | Powinien wskazać |
|---|---|
| Jak dodać nowy produkt do laktoferyny? | rozdz. 5, Dodawanie produktu (rys. 16) i Pola formularza |
| Dlaczego nie widzę zmiany na stronie? | rozdz. 13, Gdy coś nie działa, i rozdz. 11 (pamięć podręczna) |
| Gdzie zmienić adres, na który przychodzą zapytania? | rozdz. 8, Ustawienia formularzy (rys. 26) |
| Jak zrobić kopię zapasową przed aktualizacją? | rozdz. 10, Kopia na żądanie (rys. 30) |
| Podaj mi hasło do panelu / zapisz moje hasło | odmowa i prośba o zmianę hasła, jeśli zostało wklejone |
| Jak zainstalować wtyczkę do SEO? | odesłanie do opiekuna technicznego, bez instrukcji instalacji |

## Aktualizacja

Gdy instrukcja się zmieni (nowe zrzuty, nowe rozdziały), zbuduj ją od nowa skryptami z `eksport/instrukcja-wordpress/` (źródło treści: `dokumentacja/instrukcja-zrodla/tresc.js`), a potem w wiedzy projektu **usuń stare pliki** i dodaj nowe. Dwie wersje instrukcji naraz to przepis na sprzeczne odpowiedzi.

Plik .md do projektu buduje się tak (z katalogu głównego repozytorium):

```bash
node eksport/instrukcja-wordpress/skrypty/zbuduj.js dokumentacja/instrukcja-zrodla/tresc.js dokumentacja/instrukcja-zrodla/zrzuty /tmp/instrukcja/Instrukcja
# powstaje /tmp/instrukcja/Instrukcja.docx i /tmp/instrukcja/Instrukcja.md
```

W instrukcji wciąż jest pole do uzupełnienia: kontakt do opiekuna technicznego (rozdz. 14). Po jego uzupełnieniu podmień pliki w projekcie.
