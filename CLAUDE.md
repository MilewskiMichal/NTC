# NTC Andar: strona firmowa na WordPressie

Motyw `ntc-andar/` i wtyczka wdrożeniowa `ntc-deploy/` dla www.ntcandar.com.pl (produkcja, hosting Kru.pl) ze stagingiem na ntc-strona.salescons.pl. Repozytorium jest źródłem prawdy dla kodu.

**Zanim cokolwiek zmienisz, przeczytaj `eksport/przekazanie/PRZEKAZANIE.md`** (środowiska, wdrażanie, decyzje, otwarte sprawy), potem `ntc-andar/README.md` i `git log` (opisy commitów tłumaczą powody zmian).

## Zasady

- Rozmowa i teksty po polsku. W tekstach tylko dywiz "-", nigdy pauza ani półpauza.
- Pracuj na gałęzi `claude/salescons-url-review-pkmi57`. Pull request tylko na prośbę.
- Hasła i klucze tylko w `tools/.env` (w `.gitignore`, wzór `tools/.env.przyklad`). Nigdy w commitach, dokumentach i odpowiedziach. Jeśli `tools/.env` nie istnieje, poproś właściciela o nowe hasło aplikacji i klucz wdrożeniowy.
- Nie odbieraj dostępów, nie unieważniaj haseł aplikacji, nie wyłączaj NTC Deploy i nie zmieniaj haseł, dopóki właściciel nie powie, że projekt jest skończony.
- Na produkcji nic nie usuwaj bez sprawdzenia, czego dotyczy. Większe zmiany najpierw na stagingu.
- Nie wysyłaj prywatnego adresu e-mail właściciela do zewnętrznych usług.

## Polecenia

```bash
# kontrola przed wdrożeniem
for f in $(find ntc-andar ntc-deploy -name '*.php'); do php -l "$f" >/dev/null || echo "BŁĄD: $f"; done
for f in ntc-andar/assets/js/*.js; do node --check "$f"; done

# staging: wysyłka motywu przez NTC Deploy (wymaga tools/.env)
bash tools/deploy.sh --dry-run
bash tools/deploy.sh

# produkcja: paczka do wgrania w Wygląd → Motywy → Dodaj nowy → Wyślij motyw, potem LiteSpeed → Opróżnij wszystko
zip -r ntc-andar.zip ntc-andar -x '*.DS_Store'

# instrukcja dla klienta (Word + Markdown) z dokumentacja/instrukcja-zrodla/
node eksport/instrukcja-wordpress/skrypty/zbuduj.js dokumentacja/instrukcja-zrodla/tresc.js dokumentacja/instrukcja-zrodla/zrzuty /tmp/instrukcja/Instrukcja
```

## Pułapki

- Zapora Kru.pl odrzuca `/wp-json/batch/v1` i bywa, że zrywa duże wysyłki: operacje pojedynczo, z ponawianiem, a po wgraniu sprawdzaj, czy plik na serwerze się zmienił.
- Po zmianie motywu na produkcji wyczyść LiteSpeed Cache. Produkty czyszczą swoje strony same (znacznik `ntc_produkty`).
- Wersje angielskie to wpisy `ntc_en` edytowane w kokpicie. Nie uruchamiaj `tools/tresc/en_wgraj.py`, bo nadpisze ręczne poprawki.
- Bloki renderują się w PHP, a `editor.js` jest bez kroku budowania: nie dodawaj JSX ani zależności z npm do motywu.
