#!/bin/sh
# Run from the Snowball root with the pinned Atlas checkout in $1.
set -eu
atlas=${1:-atlas}
pin=a695f79e36e5133116c04ea135286cd7c8bfd18c
test "$(git -C "$atlas" rev-parse HEAD)" = "$pin"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
# Keep the two builds isolated from the source trees and from stale oleans.
git -C "$atlas" archive "$pin" novel/warning-menu | tar -x -C "$tmp"
dir=$tmp/novel/warning-menu
cp lean/WarningPrice.lean "$dir/"
cd "$dir"
lake build Half
lake env lean -DwarningAsError=true -o .lake/build/lib/lean/WarningPrice.olean WarningPrice.lean > price.log || {
  cat price.log
  exit 1
}
cat price.log
python3 - <<'PY'
from pathlib import Path
lines = Path('price.log').read_text().splitlines()
names = ['interval', 'upper', 'lower']
if len(lines) != len(names):
    raise SystemExit("Unexpected audit output")
for name, line in zip(names, lines):
    prefix = f"'Snowball.WarningPrice.{name}' depends on axioms: ["
    if not line.startswith(prefix) or not line.endswith(']'):
        raise SystemExit(line)
    if not set(line[len(prefix):-1].split(', ')) <= {'propext','Quot.sound','Classical.choice'}:
        raise SystemExit(line)
PY
lake env leanchecker -v WarningPrice
lake env leanchecker -v --fresh WarningPrice

# Delete just the final theorem in the disposable donor copy. Check that
# the donor still builds and the unchanged client fails at the expected name.
python3 - <<'PY'
from pathlib import Path
p = Path('Half.lean')
src = p.read_text()
start = src.rindex('/--', 0, src.index('theorem half_is_supremum'))
end = src.index('end Warning.Half', start)
p.write_text(src[:start] + src[end:])
PY
lake build Half
if lake env lean -DwarningAsError=true WarningPrice.lean > removal.log 2>&1; then
  echo 'Missing donor was not detected'
  exit 1
fi
grep -iE 'unknown (constant|identifier).*Warning.Half.half_is_supremum' removal.log || {
  cat removal.log
  exit 1
}
echo 'Deleting only the sharp bound breaks the lower bound as expected.'
