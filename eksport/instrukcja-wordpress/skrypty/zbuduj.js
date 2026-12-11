#!/usr/bin/env node
// Buduje instrukcję w dwóch postaciach: Word (.docx) i Markdown (.md).
//
//   node zbuduj.js <plik treści .js> <katalog ze zrzutami> <wyjście bez rozszerzenia>
//   np. node zbuduj.js ../klient/tresc.js ../klient/zrzuty ../klient/wynik/Instrukcja
//
// Plik treści eksportuje funkcję, która dostaje klocki z model.js i zwraca { meta, tresc }.
const fs = require('fs');
const path = require('path');
const klocki = require('./model');
const { doDocx } = require('./docx');
const { doMarkdown } = require('./markdown');

(async () => {
  const [plikTresci, katalogZrzutow, wyjscie] = process.argv.slice(2);
  if (!plikTresci || !katalogZrzutow || !wyjscie) {
    console.error('Użycie: node zbuduj.js <tresc.js> <katalog zrzutów> <wyjście bez rozszerzenia>');
    process.exit(1);
  }
  const zrodlo = require(path.resolve(plikTresci));
  const dok = typeof zrodlo === 'function' ? zrodlo(klocki) : zrodlo;
  fs.mkdirSync(path.dirname(path.resolve(wyjscie)), { recursive: true });

  const docx = path.resolve(wyjscie + '.docx');
  const wynik = await doDocx(dok, { katalogZrzutow: path.resolve(katalogZrzutow), wyjscie: docx });
  // Word bywa wybredny przy plikach z wpisami folderów w archiwum (np. przy współedycji w chmurze).
  try { require('child_process').execFileSync('zip', ['-dq', docx, '*/'], { stdio: 'ignore' }); } catch (e) { /* brak wpisów albo brak zip */ }
  console.log(`Word: ${docx} (${wynik.kb} KB, rozdziałów: ${wynik.rozdzialy}, rysunków: ${wynik.rysunki})`);

  const md = path.resolve(wyjscie + '.md');
  const wzgledny = path.relative(path.dirname(md), path.resolve(katalogZrzutow)).split(path.sep).join('/');
  const rozszerzenie = nazwa => (fs.existsSync(path.join(katalogZrzutow, nazwa + '.png')) && !fs.existsSync(path.join(katalogZrzutow, nazwa + '.jpg')) ? 'png' : 'jpg');
  fs.writeFileSync(md, doMarkdown(dok, { prefiksObrazow: (wzgledny ? wzgledny + '/' : ''), rozszerzenie }));
  console.log(`Markdown: ${md}`);

  // Kontrola stylu: w polskich tekstach tylko dywiz, bez pauzy i półpauzy.
  const tekst = JSON.stringify(dok);
  const kreski = (tekst.match(/[\u2013\u2014\u2212]/g) || []).length; // półpauza, pauza, minus
  if (kreski) console.warn(`Uwaga: w treści jest ${kreski} znaków pauzy, półpauzy albo minusa. Przebuduj te zdania.`);
})().catch(e => { console.error(e.message); process.exit(1); });
