#!/usr/bin/env bash
# Podgląd gotowej instrukcji: Word -> PDF (LibreOffice) -> strony JPG -> arkusze po 8 stron.
#   bash podglad.sh <plik.docx> [katalog wyjściowy]
# Arkusze (arkusz-00.jpg, ...) oglądasz, żeby wyłapać puste połowy stron,
# samotne kroki na początku strony i rysunki oderwane od tekstu.
set -euo pipefail
DOCX="$(realpath "$1")"
OUT="$(realpath -m "${2:-$(dirname "$DOCX")/podglad}")"
mkdir -p "$OUT"
NAZWA="$(basename "$DOCX" .docx)"

# Osobny profil LibreOffice, żeby nie gryzł się z otwartym programem.
timeout 300 soffice --headless --norestore "-env:UserInstallation=file://$OUT/lo-profil" \
  --convert-to pdf --outdir "$OUT" "$DOCX" >/dev/null 2>&1 || true
PDF="$OUT/$NAZWA.pdf"
[ -f "$PDF" ] || { echo "Nie udało się zrobić PDF (czy jest LibreOffice: soffice?)"; exit 1; }
echo "PDF: $PDF ($(pdfinfo "$PDF" | awk '/^Pages/ {print $2}') stron)"

rm -f "$OUT"/strona-*.jpg "$OUT"/arkusz-*.jpg
pdftoppm -jpeg -r 45 "$PDF" "$OUT/strona"
if command -v montage >/dev/null; then
  ls "$OUT"/strona-*.jpg | sort | split -l 8 -d - "$OUT/.grupa-"
  for g in "$OUT"/.grupa-*; do
    montage $(cat "$g") -tile 4x2 -geometry 440x622+6+6 -background '#d0d4da' "$OUT/arkusz-${g##*-}.jpg"
    rm -f "$g"
  done
  echo "Arkusze: $(ls "$OUT"/arkusz-*.jpg | tr '\n' ' ')"
else
  echo "Brak ImageMagick (montage): oglądaj pojedyncze strony $OUT/strona-*.jpg"
fi
# Wybraną stronę w większej rozdzielczości: pdftoppm -jpeg -r 80 -f 19 -l 19 "$PDF" "$OUT/duza"
