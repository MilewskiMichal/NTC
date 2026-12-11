# Przekazanie projektu NTC Andar innemu Claude

| Plik | Do czego |
|---|---|
| `PRZEKAZANIE.md` | wszystko, co trzeba wiedzieć, żeby prowadzić projekt dalej |
| `dostepy-wzor.md` | lista dostępów do uzupełnienia (bez haseł) |
| `../../CLAUDE.md` | krótkie zasady dla Claude Code, ładowane automatycznie w repozytorium |

## Claude Code (praca z kodem i wdrożenia)

Najprościej: nowa sesja Claude Code na tym repozytorium i gałęzi `claude/salescons-url-review-pkmi57`. `CLAUDE.md` wczyta się sam i odeśle do `PRZEKAZANIE.md`. Potem:

1. Uzupełnij poza repozytorium `dostepy-wzor.md` i przekaż sesji tylko to, czego potrzebuje: `tools/.env` z nowym hasłem aplikacji i kluczem wdrożeniowym.
2. W ustawieniach środowiska Claude Code w chmurze dopuść ruch do `ntc-strona.salescons.pl` i `www.ntcandar.com.pl`.
3. Pierwsze polecenie, np.: "Przeczytaj eksport/przekazanie/PRZEKAZANIE.md i sprawdź dostęp do stagingu według części Jak zacząć w nowej sesji".

## Projekt w claude.ai (rozmowy o projekcie bez dostępu do kodu)

1. Utwórz projekt, np. **NTC Andar - prowadzenie strony**.
2. Do wiedzy projektu dodaj `PRZEKAZANIE.md` i `ntc-andar/README.md` z repozytorium (w paczce ZIP ten drugi plik nazywa się `ntc-andar-README.md`).
3. W instrukcjach projektu napisz, że to projekt techniczny wykonawcy strony, a odpowiedzi mają się opierać na tych plikach.

**Nie dodawaj tych plików do projektu dla zespołu klienta.** Klient ma swój pakiet w `eksport/wiedza-ntc-andar/`. Hasła nie trafiają do żadnego projektu.
