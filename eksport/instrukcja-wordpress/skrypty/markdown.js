// Składa tę samą treść instrukcji do Markdown, np. jako wiedzę dla projektu w Claude.
// Rysunki zostają jako odnośniki do plików zrzutów, z podpisem pod spodem.

function doMarkdown(dok, { prefiksObrazow = 'zrzuty/', rozszerzenie = () => 'jpg' } = {}) {
  const m = dok.meta;
  const czysty = t => t.replace(/\*\*/g, '');
  const wyjscie = [];
  const dodaj = (...linie) => wyjscie.push(...linie);
  const rozdzialy = dok.tresc.filter(w => w.typ === 'H1').map(w => w.tekst);

  dodaj(`# ${m.tytul}`, '', `**${m.strona}**`, '');
  if (m.podtytul) dodaj(m.podtytul, '');
  if (m.panel) dodaj(`Panel administracyjny: ${m.panel}`, '');
  if (m.stan) dodaj(m.stan, '');
  dodaj('## Spis treści', '', ...rozdzialy.map((t, i) => `${i + 1}. ${t}`), '');

  let nrH1 = 0, nrRys = 0;
  for (const w of dok.tresc) {
    switch (w.typ) {
      case 'H1': dodaj(`## ${++nrH1}. ${w.tekst}`, ''); break;
      case 'H2': dodaj(`### ${w.tekst}`, ''); break;
      case 'P': dodaj(w.tekst, ''); break;
      case 'kroki': dodaj(...w.lista.map((t, i) => `${i + 1}. ${t}`), ''); break;
      case 'punkty': dodaj(...w.lista.map(t => `- ${t}`), ''); break;
      case 'rys': {
        nrRys++;
        const podpis = `Rys. ${nrRys}. ${czysty(w.podpis)}`;
        dodaj(`![${podpis}](${prefiksObrazow}${w.plik}.${rozszerzenie(w.plik)})`, '', `*${podpis}*`, '');
        break;
      }
      case 'ramka':
        dodaj(...w.linie.flatMap((t, i) => [i === 0 ? `> **${w.tytul}** ${t}` : `> ${t}`, ...(i < w.linie.length - 1 ? ['>'] : [])]), '');
        break;
      case 'tabela': {
        const naglowek = [`| ${w.kolumny.join(' | ')} |`, `|${w.kolumny.map(() => '---').join('|')}|`];
        const wiersz = r => `| ${r.map(k => k.replace(/\|/g, '\\|')).join(' | ')} |`;
        for (const g of w.grupy || []) dodaj(`**${g.tytul}**${g.dopisek ? ` (${g.dopisek})` : ''}`, '', ...naglowek, ...g.wiersze.map(wiersz), '');
        if (w.wiersze && w.wiersze.length) dodaj(...naglowek, ...w.wiersze.map(wiersz), '');
        break;
      }
      case 'wyroznienie': dodaj(`**${w.tekst}**`, ''); break;
      default: throw new Error('Nieznany klocek: ' + w.typ);
    }
  }
  return wyjscie.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

module.exports = { doMarkdown };
