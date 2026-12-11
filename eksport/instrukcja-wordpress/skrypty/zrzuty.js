// Zrzuty ekranu panelu WordPress do instrukcji: logowanie, czerwone ramki
// z numerami, zasłanianie danych osobowych, kadrowanie i blokada autozapisu.
// Wymaga Playwright z Chromium (npm install playwright, npx playwright install chromium).
//
//   const { start } = require('./zrzuty');
//   const z = await start({ adres: 'https://example.com', katalog: 'zrzuty' });
//   await z.zaloguj(process.env.WP_LOGIN, process.env.WP_HASLO);
//   await z.idz('/wp-admin/edit.php?post_type=page', { czekajNa: '.wp-list-table' });
//   await z.oznacz('.page-title-action', 1, { gdzie: 'prawo' });
//   await z.zdjecie('02-strony', { doDolu: '.wrap' });
//   await z.zakoncz();
//
// Ramki i numery to warstwa nałożona na ekran (position: fixed), więc po
// oznaczeniu nie przewijaj strony. Najpierw przewiń (z.przewin), potem oznaczaj.
const fs = require('fs');
const path = require('path');

const KOLOR = '#E11D48';

function zaladujPlaywright() {
  try { return require('playwright'); } catch (e) { /* szukamy dalej */ }
  try {
    const glob = require('child_process').execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return require(path.join(glob, 'playwright'));
  } catch (e) { /* brak */ }
  throw new Error('Brak Playwright. Zainstaluj: npm install playwright && npx playwright install chromium');
}

async function start(opcje = {}) {
  const {
    adres, katalog = 'zrzuty', szer = 1280, wys = 800, skala = 2, jezyk = 'pl-PL',
    sesja, bezGlowy = true, sciezkaChromium, blokujAutozapis = true,
  } = opcje;
  if (!adres) throw new Error('Podaj adres strony, np. start({ adres: "https://example.com" })');
  const { chromium } = zaladujPlaywright();
  fs.mkdirSync(katalog, { recursive: true });

  const przegladarka = await chromium.launch({ headless: bezGlowy, ...(sciezkaChromium ? { executablePath: sciezkaChromium } : {}) });
  const kontekst = await przegladarka.newContext({
    viewport: { width: szer, height: wys }, deviceScaleFactor: skala, locale: jezyk,
    storageState: sesja && fs.existsSync(sesja) ? sesja : undefined,
  });
  const strona = await kontekst.newPage();
  // Pytanie "Opuścić stronę?" przy wychodzeniu z edytora: zgadzamy się, inne okna zamykamy.
  strona.on('dialog', d => (d.type() === 'beforeunload' ? d.accept() : d.dismiss()).catch(() => {}));

  const z = { strona, kontekst, przegladarka, adres: adres.replace(/\/+$/, ''), katalog, szer, wys, pliki: [] };
  const lokator = cel => (typeof cel === 'string' ? strona.locator(cel).first() : cel);
  const url = sciezka => (/^https?:\/\//.test(sciezka) ? sciezka : z.adres + sciezka);

  /** Logowanie formularzem wp-login.php. Opcjonalnie zapisuje sesję do pliku (to są ciasteczka logowania, usuń po pracy). */
  z.zaloguj = async (login, haslo, { zapiszSesje } = {}) => {
    if (!login || !haslo) throw new Error('Brak loginu albo hasła (np. zmienne WP_LOGIN i WP_HASLO).');
    await strona.goto(url('/wp-login.php'), { waitUntil: 'domcontentloaded' });
    await strona.fill('#user_login', login);
    await strona.fill('#user_pass', haslo);
    await Promise.all([strona.waitForLoadState('domcontentloaded'), strona.click('#wp-submit')]);
    const blad = strona.locator('#login_error');
    if (await blad.count()) throw new Error('Logowanie nieudane: ' + (await blad.innerText()).trim());
    await strona.waitForSelector('#wpadminbar', { timeout: 30000 });
    if (zapiszSesje) await kontekst.storageState({ path: zapiszSesje });
  };

  /**
   * Blokuje autozapis i odświeżanie blokady edycji. Bez tego samo otwarcie edytora
   * (a tym bardziej zasłonięcie tytułu) potrafi zapisać rewizję z autozapisu.
   */
  z.blokujAutozapis = async () => {
    await kontekst.route(/admin-ajax\.php|autosaves/, route => {
      const r = route.request();
      const tresc = r.postData() || '';
      if (r.method() === 'POST' && (/autosaves/.test(r.url()) || /action=(heartbeat|autosave|wp-refresh-post-lock)/.test(tresc))) return route.abort();
      return route.continue();
    });
  };

  /** Przejście na ekran. sciezka względem adresu strony albo pełny adres. */
  z.idz = async (sciezka, { czekajNa, czas = 30000, ukryjKomunikaty = false } = {}) => {
    await z.wyczysc();
    await strona.goto(url(sciezka), { waitUntil: 'domcontentloaded', timeout: czas });
    await strona.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    if (czekajNa) await strona.waitForSelector(czekajNa, { state: 'visible', timeout: czas });
    if (ukryjKomunikaty) {
      // Tylko komunikaty na górze ekranu (np. o aktualizacjach), nie te w tabelach.
      await strona.addStyleTag({ content: '#wpbody-content > .notice, #wpbody-content > .update-nag, .wrap > .notice:not(.inline) { display: none !important; }' });
    }
    // Kursor w róg ekranu, żeby nie zostawiał podświetlonych elementów.
    await strona.mouse.move(z.szer - 2, z.wys - 2);
  };

  /** Treść edytora bloków jest w ramce (iframe "editor-canvas"); jej elementy wskazuje się przez z.ramka().locator(...). */
  z.ramka = (nazwa = 'iframe[name="editor-canvas"]') => strona.frameLocator(nazwa);

  z.klik = async cel => { await lokator(cel).click(); await strona.waitForTimeout(400); };
  z.najedz = async cel => { await lokator(cel).hover(); await strona.waitForTimeout(300); };
  z.czekaj = ms => strona.waitForTimeout(ms);

  /** Przewija tak, żeby element był na środku ekranu (także wewnątrz ramek edytora). */
  z.przewin = async (cel, blok = 'center') => {
    await lokator(cel).evaluate((e, b) => e.scrollIntoView({ block: b, inline: 'nearest' }), blok);
    await strona.waitForTimeout(300);
  };

  /** Odnośniki pod nazwą w tabeli (Edytuj, Przenieś do kosza) zwykle widać dopiero po najechaniu. */
  z.pokazAkcjeWiersza = async wiersz => {
    await lokator(wiersz).evaluate(tr => tr.querySelectorAll('.row-actions').forEach(a => a.classList.add('visible')));
  };

  /**
   * Czerwona ramka i numer przy elemencie.
   * opcje.gdzie: miejsce numeru: lewo-gora (domyślnie), prawo-gora, lewo, prawo, gora, dol, lewo-dol, prawo-dol
   * opcje.margines: odstęp ramki od elementu (px), opcje.przesun: [dx, dy] dla numeru,
   * opcje.ramka: false = sam numer, nr = null = sama ramka.
   */
  z.oznacz = async (cel, nr, opcje = {}) => {
    const { gdzie = 'lewo-gora', margines = 4, ramka = true, przesun = [0, 0] } = opcje;
    const l = lokator(cel);
    await l.waitFor({ state: 'visible', timeout: 15000 });
    const r = await l.boundingBox();
    if (!r) throw new Error('Nie widać elementu do oznaczenia: ' + cel);
    await strona.evaluate(({ r, nr, gdzie, margines, ramka, przesun, KOLOR }) => {
      let warstwa = document.getElementById('instrukcja-adnotacje');
      if (!warstwa) {
        warstwa = document.createElement('div');
        warstwa.id = 'instrukcja-adnotacje';
        Object.assign(warstwa.style, { position: 'fixed', left: '0', top: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '2147483647' });
        document.documentElement.appendChild(warstwa);
      }
      const x = r.x - margines, y = r.y - margines, w = r.width + 2 * margines, h = r.height + 2 * margines;
      if (ramka) {
        const d = document.createElement('div');
        Object.assign(d.style, { position: 'fixed', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', boxSizing: 'border-box',
          border: `3px solid ${KOLOR}`, borderRadius: '6px', boxShadow: '0 0 0 2px rgba(255,255,255,.9)' });
        warstwa.appendChild(d);
      }
      if (nr !== null && nr !== undefined) {
        const R = 12;
        const poz = {
          'lewo-gora': [x - R, y - R], 'prawo-gora': [x + w - R, y - R], 'lewo-dol': [x - R, y + h - R], 'prawo-dol': [x + w - R, y + h - R],
          lewo: [x - 2 * R - 6, y + h / 2 - R], prawo: [x + w + 6, y + h / 2 - R], gora: [x + w / 2 - R, y - 2 * R - 6], dol: [x + w / 2 - R, y + h + 6],
        }[gdzie];
        if (!poz) throw new Error('Nieznane miejsce numeru: ' + gdzie);
        const bx = Math.max(2, Math.min(window.innerWidth - 2 * R - 2, poz[0] + przesun[0]));
        const by = Math.max(2, Math.min(window.innerHeight - 2 * R - 2, poz[1] + przesun[1]));
        const b = document.createElement('div');
        b.textContent = String(nr);
        Object.assign(b.style, { position: 'fixed', left: bx + 'px', top: by + 'px', width: 2 * R + 'px', height: 2 * R + 'px', borderRadius: '50%',
          background: KOLOR, color: '#fff', font: '700 14px/24px Arial, Helvetica, sans-serif', textAlign: 'center',
          boxShadow: '0 0 0 2px #fff, 0 2px 6px rgba(0,0,0,.35)' });
        warstwa.appendChild(b);
      }
    }, { r, nr, gdzie, margines, ramka, przesun, KOLOR });
  };

  /**
   * Zasłania dane osobowe: nakłada na każdy pasujący element prostokąt w kolorze tła
   * z wymyślonym tekstem. Niczego nie wpisuje w pola, więc edytor nie widzi zmian.
   * tekst: napis albo lista napisów (po jednym na kolejny pasujący element).
   * selektor: napis albo lokator Playwright (np. z ramki edytora: z.ramka().locator('h1')).
   */
  z.zaslon = async (selektor, tekst) => {
    const wszystkie = typeof selektor === 'string' ? strona.locator(selektor) : selektor;
    const ile = await wszystkie.count();
    for (let i = 0; i < ile; i++) {
      const el = wszystkie.nth(i);
      if (!(await el.isVisible())) continue;
      const r = await el.boundingBox();
      if (!r) continue;
      const styl = await el.evaluate(e => {
        const s = getComputedStyle(e);
        let tlo = s.backgroundColor, p = e;
        while ((tlo === 'rgba(0, 0, 0, 0)' || tlo === 'transparent') && p.parentElement) { p = p.parentElement; tlo = getComputedStyle(p).backgroundColor; }
        return { tlo: tlo === 'rgba(0, 0, 0, 0)' ? '#ffffff' : tlo, kolor: s.color, czcionka: s.font, wciecie: s.paddingLeft, wyrownanie: s.textAlign };
      });
      const napis = Array.isArray(tekst) ? (tekst[i] ?? tekst[tekst.length - 1]) : tekst;
      await strona.evaluate(({ r, styl, napis }) => {
        let warstwa = document.getElementById('instrukcja-adnotacje');
        if (!warstwa) {
          warstwa = document.createElement('div');
          warstwa.id = 'instrukcja-adnotacje';
          Object.assign(warstwa.style, { position: 'fixed', left: '0', top: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '2147483647' });
          document.documentElement.appendChild(warstwa);
        }
        const d = document.createElement('div');
        d.textContent = napis;
        Object.assign(d.style, { position: 'fixed', left: r.x + 1 + 'px', top: r.y + 1 + 'px', width: Math.max(0, r.width - 2) + 'px', height: Math.max(0, r.height - 2) + 'px',
          background: styl.tlo, color: styl.kolor, font: styl.czcionka, paddingLeft: styl.wciecie, boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: styl.wyrownanie === 'center' ? 'center' : 'flex-start', overflow: 'hidden', whiteSpace: 'nowrap' });
        warstwa.insertBefore(d, warstwa.firstChild); // pod ramkami i numerami
      }, { r, styl, napis });
    }
    return ile;
  };

  /** Usuwa ramki, numery i zasłony. idz() robi to samo przy każdym przejściu. */
  z.wyczysc = async () => {
    await strona.evaluate(() => { const w = document.getElementById('instrukcja-adnotacje'); if (w) w.remove(); }).catch(() => {});
  };

  /**
   * Zapisuje zrzut JPG.
   * opcje.obszar: selektor albo { x, y, width, height } do wycięcia fragmentu (plus opcje.zapas),
   * opcje.doDolu: selektor, na którego dolnej krawędzi zrzut się kończy (ucina pusty dół ekranu),
   * opcje.jakosc: jakość JPG (domyślnie 85).
   */
  z.zdjecie = async (nazwa, opcje = {}) => {
    const { obszar, doDolu, zapas = 16, jakosc = 85 } = opcje;
    let clip;
    if (obszar) {
      const r = typeof obszar === 'object' && !obszar.boundingBox ? obszar : await lokator(obszar).boundingBox();
      if (!r) throw new Error('Nie widać obszaru zrzutu: ' + obszar);
      clip = { x: r.x - zapas, y: r.y - zapas, width: r.width + 2 * zapas, height: r.height + 2 * zapas };
    } else if (doDolu) {
      const r = await lokator(doDolu).boundingBox();
      if (!r) throw new Error('Nie widać elementu: ' + doDolu);
      clip = { x: 0, y: 0, width: z.szer, height: r.y + r.height + zapas };
    }
    if (clip) {
      // Wycinek musi mieścić się w oknie.
      clip.x = Math.max(0, Math.floor(clip.x)); clip.y = Math.max(0, Math.floor(clip.y));
      clip.width = Math.min(z.szer - clip.x, Math.ceil(clip.width)); clip.height = Math.min(z.wys - clip.y, Math.ceil(clip.height));
    }
    const plik = path.join(z.katalog, `${nazwa}.jpg`);
    await strona.screenshot({ path: plik, type: 'jpeg', quality: jakosc, clip, animations: 'disabled', caret: 'hide' });
    z.pliki.push(plik);
    return plik;
  };

  z.zakoncz = async () => { await przegladarka.close(); };

  // Domyślnie blokada działa od pierwszego żądania, także na kokpicie zaraz po zalogowaniu.
  if (blokujAutozapis) await z.blokujAutozapis();

  return z;
}

module.exports = { start, KOLOR };
