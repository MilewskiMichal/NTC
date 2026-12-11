// Szablon sesji zrzutów dla typowej strony na WordPressie (panel po polsku).
// Skopiuj do katalogu klienta, popraw listę UJECIA i uruchom:
//
//   WP_ADRES=https://example.com WP_LOGIN=konto-do-zrzutow WP_HASLO='...' \
//     node zrzuty-klient.js zrzuty [--tylko 01-logowanie,02-strony]
//
// Hasło trzymaj w zmiennej środowiskowej albo w pliku .env poza repozytorium.
// Najlepiej załóż na czas zrzutów osobne konto administratora i usuń je po pracy.
//
// Selektory sprawdzaj w narzędziach deweloperskich przeglądarki: zmieniają się
// między wersjami WordPressa i wtyczek. Napisy przycisków (getByRole) są zwykle
// trwalsze niż klasy CSS.
const path = require('path');
const { start } = require(process.env.ZRZUTY_LIB || path.join(__dirname, '../skrypty/zrzuty'));

const UJECIA = [
  {
    plik: '01-logowanie', sciezka: '/wp-login.php', bezLogowania: true, czekajNa: '#loginform',
    oznacz: [['#user_login', 1, { gdzie: 'lewo' }], ['#nav a', 2, { gdzie: 'prawo' }]],
    zdjecie: { obszar: '#login', zapas: 40 },
  },
  {
    plik: '02-strony', sciezka: '/wp-admin/edit.php?post_type=page', czekajNa: '.wp-list-table',
    przygotuj: async z => z.pokazAkcjeWiersza('#the-list tr:first-child'),
    oznacz: [['.page-title-action', 1, { gdzie: 'prawo' }], ['#the-list tr:first-child .row-actions .edit a', 2, { gdzie: 'dol' }]],
    zaslon: [['#the-list .column-author a', 'Jan Kowalski']],
    zdjecie: { doDolu: '.wrap' },
  },
  {
    // Edytor bloków: identyfikator strony podaj w zmiennej WP_STRONA_ID (np. strona główna).
    plik: '03-edytor', sciezka: () => `/wp-admin/post.php?post=${process.env.WP_STRONA_ID}&action=edit`,
    czekajNa: 'iframe[name="editor-canvas"]',
    przygotuj: async z => {
      // Okno "Witaj w edytorze" przy pierwszym wejściu.
      const zamknij = z.strona.getByRole('button', { name: /Zamknij/ });
      if (await zamknij.count()) await zamknij.first().click().catch(() => {});
      await z.czekaj(1500);
    },
    oznacz: [
      [z => z.ramka().locator('h1, .wp-block-heading').first(), 1, { gdzie: 'lewo' }],
      [z => z.strona.getByRole('button', { name: /^(Zapisz|Aktualizuj|Opublikuj)$/ }).first(), 2, { gdzie: 'dol' }],
    ],
    zdjecie: {},
  },
  {
    plik: '04-media', sciezka: '/wp-admin/upload.php?mode=grid', czekajNa: '.attachments-browser',
    oznacz: [['.page-title-action', 1, { gdzie: 'prawo' }], ['#media-search-input', 2, { gdzie: 'lewo' }]],
    zdjecie: {},
  },
  {
    plik: '05-wpisy', sciezka: '/wp-admin/edit.php', czekajNa: '.wp-list-table',
    oznacz: [['.page-title-action', 1, { gdzie: 'prawo' }]],
    zaslon: [['#the-list .column-author a', 'Jan Kowalski']],
    zdjecie: { doDolu: '.wrap' },
  },
  {
    // Motywy klasyczne. Przy motywach blokowych menu jest w Wygląd → Edytor → Nawigacja.
    plik: '06-menu', sciezka: '/wp-admin/nav-menus.php', czekajNa: '#menu-to-edit',
    przygotuj: async z => {
      const pierwsza = z.strona.locator('#menu-to-edit .menu-item').first();
      await pierwsza.locator('.item-edit').click();
      await z.czekaj(400);
    },
    oznacz: [
      ['#menu-to-edit .menu-item:first-child .item-edit', 1, { gdzie: 'prawo' }],
      ['#save_menu_footer, #save_menu_header', 2, { gdzie: 'prawo' }],
    ],
    zdjecie: {},
  },
  {
    plik: '07-dostosuj', sciezka: '/wp-admin/customize.php', czekajNa: '#customize-theme-controls', czas: 60000,
    oznacz: [['#accordion-section-title_tagline, #accordion-section-title_tagline .accordion-section-title, li[id*="title_tagline"]', 1, { gdzie: 'prawo' }]],
    zdjecie: {},
  },
  {
    plik: '08-aktualizacje', sciezka: '/wp-admin/update-core.php', czekajNa: '.wrap',
    oznacz: [['.wrap h2:first-of-type', 1, { gdzie: 'lewo' }]],
    zdjecie: { doDolu: '.wrap' },
  },
  {
    plik: '09-wtyczki', sciezka: '/wp-admin/plugins.php', czekajNa: '.wp-list-table',
    oznacz: [['#the-list tr:first-child .column-auto-updates a, #the-list tr:first-child .toggle-auto-update', 1, { gdzie: 'dol' }]],
    zdjecie: { doDolu: '.wrap' },
  },
  {
    plik: '10-uzytkownicy', sciezka: '/wp-admin/users.php', czekajNa: '.wp-list-table',
    oznacz: [['.page-title-action', 1, { gdzie: 'prawo' }], ['#the-list tr:first-child .column-role', 2, { gdzie: 'prawo' }]],
    zaslon: [['#the-list .column-email a', 'jan.kowalski@example.com'], ['#the-list .column-name', 'Jan Kowalski']],
    zdjecie: { doDolu: '.wrap' },
  },
  {
    plik: '11-nowy-uzytkownik', sciezka: '/wp-admin/user-new.php', czekajNa: '#createuser',
    oznacz: [['#user_login', 1, { gdzie: 'prawo' }], ['#email', 2, { gdzie: 'prawo' }], ['#role', 3, { gdzie: 'prawo' }], ['#createusersub', 4, { gdzie: 'prawo' }]],
    zdjecie: { doDolu: '#createuser' },
  },
  {
    plik: '12-haslo', sciezka: '/wp-admin/profile.php', czekajNa: '#your-profile',
    przygotuj: async z => z.przewin('.wp-generate-pw'),
    oznacz: [['.wp-generate-pw', 1, { gdzie: 'prawo' }]],
    zdjecie: {},
  },
];

(async () => {
  const katalog = process.argv[2] || 'zrzuty';
  const i = process.argv.indexOf('--tylko');
  const tylko = i > -1 ? process.argv[i + 1].split(',') : null;
  const z = await start({ adres: process.env.WP_ADRES, katalog });
  const wynik = { ok: [], bledy: [] };
  let zalogowany = false;
  try {
    for (const u of UJECIA) {
      if (tylko && !tylko.includes(u.plik)) continue;
      try {
        if (!u.bezLogowania && !zalogowany) { await z.zaloguj(process.env.WP_LOGIN, process.env.WP_HASLO); zalogowany = true; }
        await z.idz(typeof u.sciezka === 'function' ? u.sciezka() : u.sciezka, { czekajNa: u.czekajNa, czas: u.czas });
        if (u.przygotuj) await u.przygotuj(z);
        for (const [sel, tekst] of u.zaslon || []) await z.zaslon(sel, tekst);
        for (const [cel, nr, opcje] of u.oznacz || []) await z.oznacz(typeof cel === 'function' ? cel(z) : cel, nr, opcje);
        await z.zdjecie(u.plik, u.zdjecie || {});
        wynik.ok.push(u.plik);
      } catch (e) {
        wynik.bledy.push(`${u.plik}: ${e.message.split('\n')[0]}`);
      }
    }
  } finally {
    await z.zakoncz();
  }
  console.log('Gotowe:', wynik.ok.join(', ') || 'nic');
  if (wynik.bledy.length) { console.log('Do poprawy:\n  ' + wynik.bledy.join('\n  ')); process.exitCode = 1; }
})();
