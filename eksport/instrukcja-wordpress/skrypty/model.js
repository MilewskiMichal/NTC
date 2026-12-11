// Klocki treści instrukcji. Treść to zwykłe obiekty, więc ten sam plik treści
// składa się i do Worda (docx.js), i do Markdown (markdown.js).
//
// Znaczniki w tekstach:
//   **pogrubienie**
//   (1), (2) ... numery z ramek na zrzutach, w Wordzie czerwone i pogrubione

const H1 = tekst => ({ typ: 'H1', tekst });

// opcje: { nowaStrona: true } zaczyna śródtytuł od nowej strony (np. przed dużą tabelą).
const H2 = (tekst, opcje = {}) => ({ typ: 'H2', tekst, opcje });

// opcje trafiają wprost do akapitu Worda, np. { spacing: { before: 240, after: 120 } }.
// Akapit kończący się dwukropkiem albo stojący tuż przed rysunkiem trzyma się
// na stronie z tym, co po nim (robi to silnik, nie trzeba tego ustawiać).
const P = (tekst, opcje = {}) => ({ typ: 'P', tekst, opcje });

const kroki = lista => ({ typ: 'kroki', lista });
const punkty = lista => ({ typ: 'punkty', lista });

// plik: nazwa zrzutu bez rozszerzenia (szuka .jpg, potem .png).
// szer: maksymalna szerokość w pikselach strony (domyślnie 580, pełna szerokość tekstu to ok. 640).
const rys = (plik, podpis, szer) => ({ typ: 'rys', plik, podpis, szer });

// rodzaj: 'uwaga' (pomarańczowa) albo 'rada' (morska). tekst: napis albo lista akapitów.
const ramka = (rodzaj, tytul, tekst) => ({ typ: 'ramka', rodzaj, tytul, linie: Array.isArray(tekst) ? tekst : [tekst] });

// Tabela dwu- lub wielokolumnowa.
//   kolumny: nagłówki, np. ['Kolumna w tabeli na stronie', 'Pole w formularzu produktu']
//   szerokosci: szerokości kolumn w twipach, suma 9638 przy marginesach 2 cm na A4
//   grupy: [{ tytul, dopisek, wiersze: [[a, b], ...] }]  albo  wiersze: [[a, b], ...]
const tabela = ({ kolumny, szerokosci, grupy, wiersze }) => ({ typ: 'tabela', kolumny, szerokosci, grupy, wiersze });

// Żółte wyróżnienie do uzupełnienia, np. dane kontaktowe opiekuna.
const wyroznienie = tekst => ({ typ: 'wyroznienie', tekst });

module.exports = { H1, H2, P, kroki, punkty, rys, ramka, tabela, wyroznienie };
