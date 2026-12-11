# Eksport do innego Claude

Trzy paczki, każda do innego zastosowania. Żadna nie zawiera haseł.

| Katalog | Co to jest | Dla kogo |
|---|---|---|
| `instrukcja-wordpress/` | skill: robienie instrukcji obsługi strony WordPress w Wordzie ze zrzutami panelu | dla Ciebie, do kolejnych stron klientów |
| `wiedza-ntc-andar/` | instrukcja NTC Andar jako wiedza do projektu Claude + polecenie projektu | dla zespołu klienta (pytania o obsługę strony) |
| `przekazanie/` | dokument przekazania projektu NTC Andar + wzór listy dostępów | dla Claude, który przejmie pracę nad stroną |

## Skill `instrukcja-wordpress`

**claude.ai:** spakuj katalog `instrukcja-wordpress` do ZIP (katalog ma być w środku archiwum, z `SKILL.md` w nim) i wgraj w ustawieniach claude.ai: **Settings → Capabilities → Skills** (wgrywanie własnego skilla). Wymaga włączonego wykonywania kodu. Zrzuty z panelu wymagają dostępu do strony z przeglądarki, więc w czacie skill najlepiej sprawdza się przy składaniu Worda z gotowych zrzutów.

**Claude Code:** skopiuj katalog do `~/.claude/skills/instrukcja-wordpress/` (dla wszystkich projektów) albo do `.claude/skills/instrukcja-wordpress/` w repozytorium klienta. Tu działa wszystko, także zrzuty, o ile środowisko przepuszcza ruch do strony.

Wywołanie: "Zrób instrukcję obsługi strony www.example.com ze zrzutami panelu" albo `/instrukcja-wordpress`.

W `instrukcja-wordpress/przyklad/` są materiały klienta (treść instrukcji NTC Andar i 10 zrzutów). Jeśli udostępniasz skill poza firmą, usuń ten katalog albo podmień na własny przykład.

## Wiedza `wiedza-ntc-andar`

Instrukcja w Markdown i PDF oraz gotowe polecenie projektu. Opis założenia projektu i pytania testowe: `wiedza-ntc-andar/README.md`.

## Przekazanie `przekazanie`

`PRZEKAZANIE.md` opisuje środowiska, wdrażanie, decyzje i otwarte sprawy. W Claude Code wystarczy praca na tym repozytorium: `CLAUDE.md` w katalogu głównym odsyła do przekazania. Hasła trzeba założyć od nowa (lista w `dostepy-wzor.md`), bo poprzednie przepadły razem z dawną maszyną roboczą.
