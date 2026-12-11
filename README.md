# NTC Andar - strona firmowa

Motyw WordPress `ntc-andar` i wtyczka wdrożeniowa `ntc-deploy` dla
NTC ANDAR Sp. z o.o. Produkcja: https://www.ntcandar.com.pl (od 8.11.2026),
staging: https://ntc-strona.salescons.pl

## Struktura

- `ntc-andar/` - motyw (bloki serwerowe, szablony, style)
- `ntc-deploy/` - wtyczka wdrożeniowa (wysyłka plików, wsadowe operacje na treści), tylko na stagingu
- `tools/` - skrypty wdrożeniowe i skrypty treści
- `dokumentacja/` - instrukcja obsługi strony dla Klienta (Word i PDF, ze zrzutami
  z panelu WordPress, stan na 23.11.2026) i jej źródło (`instrukcja-zrodla/`)
- `eksport/` - paczki do innego Claude: skill do instrukcji, wiedza dla
  projektu klienta, przekazanie projektu
- `CLAUDE.md` - zasady pracy dla Claude Code

## Uwaga

Repozytorium jest źródłem prawdy dla kodu. Stan środowisk, sposób wdrażania
i otwarte sprawy opisuje `eksport/przekazanie/PRZEKAZANIE.md`.
