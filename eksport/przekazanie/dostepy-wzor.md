# Dostępy do projektu NTC Andar (wzór do uzupełnienia)

**Nie wpisuj tu haseł, jeśli plik leży w repozytorium.** Skopiuj go poza repozytorium (albo przenieś pozycje do menedżera haseł) i dopiero tam uzupełnij. Do pracy skryptów potrzebny jest tylko plik `tools/.env` (wzór: `tools/.env.przyklad`), który jest w `.gitignore`.

Hasła z poprzedniej maszyny przepadły razem z nią (11.12.2026). Stare hasła aplikacji dalej działają na serwerach, więc przy zakładaniu nowych warto je unieważnić.

## WordPress: produkcja

| Pole | Wartość |
|---|---|
| Panel | https://www.ntcandar.com.pl/wp-admin |
| Konto do pracy (login) | |
| Hasło | |
| Hasło aplikacji (nazwa i wartość) | |
| Kto jeszcze ma konto | admin, claude, konto klienta (administrator), redakcja (Autor) |

## WordPress: staging

| Pole | Wartość |
|---|---|
| Panel | https://ntc-strona.salescons.pl/wp-admin |
| Konto do pracy (login) | |
| Hasło | |
| Hasło aplikacji (nazwa i wartość) | |
| `NTC_DEPLOY_KEY` (z `wp-config.php`, min. 20 znaków) | |

## Hosting produkcji: Kru.pl

| Pole | Wartość |
|---|---|
| Panel klienta Kru.pl (login) | |
| DirectAdmin (adres, login, hasło) | serwer node12.kru.pl |
| FTP / SFTP (host, login, hasło) | |
| Baza danych (nazwa, użytkownik, hasło) i phpMyAdmin | |
| Kto ma dostęp po stronie klienta | |

## Hosting stagingu: Hostido

| Pole | Wartość |
|---|---|
| Panel (adres, login, hasło) | |
| FTP / SFTP | |
| Baza danych i phpMyAdmin | |

## Domena i DNS: nazwa.pl

| Pole | Wartość |
|---|---|
| Panel nazwa.pl (login, kto ma dostęp) | |
| Rekordy do pilnowania | MX (Microsoft 365), SPF, `ntcstrona._domainkey` (DKIM maili ze strony), DMARC (sprawdzić, czy jest) |

## Poczta: Microsoft 365

| Pole | Wartość |
|---|---|
| Administrator konta Microsoft 365 po stronie klienta | |
| Skrzynka na zgłoszenia z formularzy | biuro@ (adresy w Dostosuj → NTC - Formularze) |

## Kod i narzędzia

| Pole | Wartość |
|---|---|
| Repozytorium | GitHub `MilewskiMichal/NTC`, gałąź `claude/salescons-url-review-pkmi57` |
| Kto ma dostęp do repozytorium | |
| Plik `tools/.env` | `NTC_SITE`, `NTC_USER`, `NTC_APP_PASS`, `NTC_DEPLOY_KEY` (tylko lokalnie) |

## Kopie zapasowe

| Pole | Wartość |
|---|---|
| WPvivid na produkcji | kopie w katalogu strony na serwerze; harmonogram był wyłączony (23.11.2026) |
| Zdalne miejsce na kopie (jeśli ustalone) | |
| Kopia DirectAdmin i eksport SQL z dnia przeniesienia (8.11.2026) | gdzie leżą: |
