// Wymiary obrazów JPG i PNG prosto z nagłówka pliku, bez zewnętrznych narzędzi.
const fs = require('fs');

function wymiaryObrazu(sciezka) {
  const b = fs.readFileSync(sciezka);
  if (b.readUInt32BE(0) === 0x89504e47) return { szer: b.readUInt32BE(16), wys: b.readUInt32BE(20), typ: 'png' };
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const znacznik = b[i + 1];
      // SOF0..SOF15 bez DHT (C4), JPG (C8) i DAC (CC) niesie wymiary.
      if (znacznik >= 0xc0 && znacznik <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(znacznik)) {
        return { wys: b.readUInt16BE(i + 5), szer: b.readUInt16BE(i + 7), typ: 'jpg' };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  throw new Error('Nieobsługiwany obraz (tylko JPG i PNG): ' + sciezka);
}

module.exports = { wymiaryObrazu };
