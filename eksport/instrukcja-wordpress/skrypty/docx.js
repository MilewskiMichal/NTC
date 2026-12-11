// Składa treść instrukcji (klocki z model.js) w plik Word.
// Układ: strona tytułowa, spis treści z odnośnikami, rozdziały od nowej strony,
// numerowane kroki, ramki z uwagami, zrzuty z podpisami, nagłówek i stopka "Strona X z Y".
const fs = require('fs');
const path = require('path');
const { wymiaryObrazu } = require('./obrazy');

function zaladujDocx() {
  try { return require('docx'); } catch (e) { /* szukamy dalej */ }
  try {
    const glob = require('child_process').execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return require(path.join(glob, 'docx'));
  } catch (e) { /* brak */ }
  throw new Error('Brak modułu docx. Zainstaluj go: npm install docx');
}

const SZER_PX = 580; // domyślna szerokość zrzutu; pełna szerokość tekstu A4 z marginesami 2 cm to ok. 640
const MAX_WYS = 700; // wyższe zrzuty są zmniejszane

async function doDocx(dok, { katalogZrzutow, wyjscie }) {
  const {
    Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType, Footer, Header, PageNumber,
    LevelFormat, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, Bookmark, InternalHyperlink,
  } = zaladujDocx();

  const m = dok.meta;
  const NAVY = (m.kolory && m.kolory.glowny) || '1F4493';
  const TEAL = (m.kolory && m.kolory.akcent) || '049899';
  const RED = 'E11D48', GREY = '5F6B7A', AMBER = 'C2410C';

  let nrRys = 0, nrListy = 0;
  const rozdzialy = [];

  // **pogrubienie** i numery z rysunków, np. (1), na czerwono jak na zrzutach.
  function runs(t, base = {}) {
    return t.split(/(\*\*[^*]+\*\*|\(\d{1,2}\))/).filter(Boolean).map(k => {
      if (k.startsWith('**')) return new TextRun({ ...base, text: k.slice(2, -2), bold: true });
      if (/^\(\d{1,2}\)$/.test(k)) return new TextRun({ ...base, text: k, bold: true, color: RED });
      return new TextRun({ ...base, text: k });
    });
  }

  function plikZrzutu(nazwa) {
    for (const ext of ['jpg', 'jpeg', 'png']) {
      const p = path.join(katalogZrzutow, `${nazwa}.${ext}`);
      if (fs.existsSync(p)) return p;
    }
    throw new Error(`Brak zrzutu ${nazwa}.jpg/.png w ${katalogZrzutow}`);
  }

  const R = {
    H1(w) {
      const id = 'rozdzial_' + (rozdzialy.length + 1);
      rozdzialy.push({ id, t: w.tekst });
      return [new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true,
        children: [new Bookmark({ id, children: [new TextRun(`${rozdzialy.length}. ${w.tekst}`)] })] })];
    },
    H2(w) {
      const o = w.opcje && w.opcje.nowaStrona ? { pageBreakBefore: true, spacing: { before: 0, after: 120 } } : {};
      return [new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(w.tekst)], ...o })];
    },
    P(w, nastepny) {
      const trzymaj = /:\s*$/.test(w.tekst) || Boolean(nastepny && nastepny.typ === 'rys');
      return [new Paragraph({ children: runs(w.tekst), spacing: { after: 140, line: 288 }, keepNext: trzymaj, ...w.opcje })];
    },
    kroki(w) {
      const inst = ++nrListy;
      return w.lista.map(t => new Paragraph({ children: runs(t), numbering: { reference: 'kroki', level: 0, instance: inst }, spacing: { after: 90, line: 288 } }));
    },
    punkty(w) {
      return w.lista.map(t => new Paragraph({ children: runs(t), numbering: { reference: 'punkty', level: 0 }, spacing: { after: 70, line: 288 } }));
    },
    rys(w) {
      nrRys++;
      const plik = plikZrzutu(w.plik);
      const { szer, wys, typ } = wymiaryObrazu(plik);
      // Zrzuty robione w skali 2 (Retina), więc połowa pikseli to naturalny rozmiar.
      let sw = Math.min(w.szer || SZER_PX, szer / 2), sh = sw * wys / szer;
      if (sh > MAX_WYS) { sh = MAX_WYS; sw = sh * szer / wys; }
      return [
        new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 160, after: 80 },
          children: [new ImageRun({ type: typ, data: fs.readFileSync(plik),
            transformation: { width: Math.round(sw), height: Math.round(sh) },
            altText: { title: `Rysunek ${nrRys}`, description: w.podpis.replace(/\*\*/g, ''), name: w.plik } })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 },
          children: [new TextRun({ text: `Rys. ${nrRys}. `, bold: true, size: 18, color: GREY }), ...runs(w.podpis, { size: 18, color: GREY, italics: true })] }),
      ];
    },
    ramka(w) {
      const kolor = w.rodzaj === 'uwaga' ? AMBER : TEAL, tlo = w.rodzaj === 'uwaga' ? 'FFF4E8' : 'E6F5F5';
      return w.linie.map((t, i) => new Paragraph({
        children: [...(i === 0 ? [new TextRun({ text: w.tytul + ' ', bold: true, color: kolor })] : []), ...runs(t)],
        shading: { type: ShadingType.CLEAR, fill: tlo, color: 'auto' },
        border: { left: { style: BorderStyle.SINGLE, size: 24, color: kolor, space: 8 } },
        indent: { left: 180, right: 180 },
        spacing: { before: i === 0 ? 160 : 60, after: i === w.linie.length - 1 ? 220 : 0, line: 288 },
      }));
    },
    tabela(w) {
      const szer = w.szerokosci || w.kolumny.map(() => Math.floor(9638 / w.kolumny.length));
      const suma = szer.reduce((a, b) => a + b, 0);
      const ram = { style: BorderStyle.SINGLE, size: 4, color: 'C9D3DF' };
      const brzegi = { top: ram, bottom: ram, left: ram, right: ram };
      const kom = (t, sz, o = {}) => new TableCell({ width: { size: sz, type: WidthType.DXA }, borders: brzegi,
        margins: { top: 20, bottom: 20, left: 110, right: 110 }, shading: o.tlo ? { type: ShadingType.CLEAR, fill: o.tlo, color: 'auto' } : undefined,
        columnSpan: o.span, children: [new Paragraph({ spacing: { before: 0, after: 0, line: 240 }, children: o.runs || runs(t, { size: 18, ...(o.base || {}) }) })] });
      const wiersz = komorki => new TableRow({ cantSplit: true, children: komorki.map((t, i) => kom(t, szer[i], i === 0 ? { base: { bold: true } } : {})) });
      const wiersze = [new TableRow({ tableHeader: true, children: w.kolumny.map((k, i) =>
        kom('', szer[i], { tlo: NAVY, runs: [new TextRun({ text: k, bold: true, color: 'FFFFFF', size: 18 })] })) })];
      for (const g of w.grupy || []) {
        wiersze.push(new TableRow({ cantSplit: true, children: [kom('', suma, { span: szer.length, tlo: 'E6F5F5', runs: [
          new TextRun({ text: g.tytul, bold: true, color: NAVY, size: 18 }),
          ...(g.dopisek ? [new TextRun({ text: `   ${g.dopisek}`, color: GREY, size: 16 })] : [])] })] }));
        for (const r of g.wiersze) wiersze.push(wiersz(r));
      }
      for (const r of w.wiersze || []) wiersze.push(wiersz(r));
      return [new Table({ width: { size: suma, type: WidthType.DXA }, columnWidths: szer, rows: wiersze })];
    },
    wyroznienie(w) {
      return [new Paragraph({ spacing: { before: 120, after: 200 }, children: [new TextRun({ text: w.tekst, bold: true, highlight: 'yellow' })] })];
    },
  };

  const tresc = [];
  dok.tresc.forEach((w, i) => {
    if (!R[w.typ]) throw new Error('Nieznany klocek: ' + w.typ);
    tresc.push(...R[w.typ](w, dok.tresc[i + 1]));
  });

  /* strona tytułowa i spis treści */
  const tytulowa = [];
  if (m.logo) {
    const plik = path.isAbsolute(m.logo) ? m.logo : path.join(katalogZrzutow, m.logo);
    const { szer, wys, typ } = wymiaryObrazu(plik);
    tytulowa.push(new Paragraph({ spacing: { before: 1800, after: 1000 }, alignment: AlignmentType.LEFT,
      children: [new ImageRun({ type: typ, data: fs.readFileSync(plik), transformation: { width: 330, height: Math.round(330 * wys / szer) },
        altText: { title: m.logoOpis || 'Logo', description: m.logoOpis || 'Logo', name: 'logo' } })] }));
  } else {
    tytulowa.push(new Paragraph({ spacing: { before: 2800 }, children: [] }));
  }
  tytulowa.push(
    new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: m.tytul, bold: true, size: 56, color: NAVY })] }),
    new Paragraph({ spacing: { after: 480 }, children: [new TextRun({ text: m.strona, size: 36, color: TEAL })] }),
    new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: m.podtytul || '', size: 24, color: GREY })] }),
    new Paragraph({ spacing: { before: 1600, after: 60 }, border: { top: { style: BorderStyle.SINGLE, size: 6, color: 'C9D3DF', space: 12 } },
      children: [new TextRun({ text: 'Panel administracyjny: ', size: 20, color: GREY }), new TextRun({ text: m.panel, size: 20, bold: true, color: NAVY })] }),
    new Paragraph({ children: [new TextRun({ text: m.stan || '', size: 20, color: GREY })] }),
  );
  const spis = [
    new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun('Spis treści')] }),
    ...rozdzialy.map((r, i) => new Paragraph({ spacing: { after: 110 }, children: [
      new TextRun({ text: `${i + 1}.  `, bold: true, color: NAVY }),
      new InternalHyperlink({ anchor: r.id, children: [new TextRun({ text: r.t, color: NAVY, underline: {} })] })] })),
    new Paragraph({ spacing: { before: 360 }, children: runs('Kliknij tytuł rozdziału z wciśniętym klawiszem **Ctrl** (na Macu **Cmd**), żeby do niego przejść.', { color: GREY, size: 18 }) }),
  ];

  const w = m.wlasciwosci || {};
  const doc = new Document({
    creator: w.autor || '', title: w.tytul || m.tytul, description: w.opis || m.podtytul || '',
    styles: {
      default: {
        document: { run: { font: 'Arial', size: 21, color: '1F2937' } },
        heading1: { run: { font: 'Arial', size: 34, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 240 }, keepNext: true } },
        heading2: { run: { font: 'Arial', size: 26, bold: true, color: TEAL }, paragraph: { spacing: { before: 300, after: 120 }, keepNext: true } },
      },
    },
    numbering: { config: [
      { reference: 'kroki', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 420, hanging: 300 } }, run: { bold: true, color: NAVY } } }] },
      { reference: 'punkty', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 420, hanging: 260 } }, run: { color: TEAL } } }] },
    ] },
    sections: [{
      properties: { titlePage: true, page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      headers: {
        first: new Header({ children: [new Paragraph('')] }),
        default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: m.naglowek || m.tytul, size: 16, color: GREY })] })] }),
      },
      footers: {
        first: new Footer({ children: [new Paragraph('')] }),
        default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
          new TextRun({ text: 'Strona ', size: 16, color: GREY }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: GREY }),
          new TextRun({ text: ' z ', size: 16, color: GREY }), new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: GREY })] })] }),
      },
      children: [...tytulowa, ...spis, ...tresc],
    }],
  });

  const bufor = await Packer.toBuffer(doc);
  fs.writeFileSync(wyjscie, bufor);
  return { rozdzialy: rozdzialy.length, rysunki: nrRys, kb: Math.round(bufor.length / 1024) };
}

module.exports = { doDocx };
