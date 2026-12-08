#!/usr/bin/env bash
# Refresh the local DB-IP City Lite database atomically. nginx checks its mtime hourly.
set -euo pipefail
dbdir=/var/lib/dbip
release="$(date -u +%Y-%m)"
database="$dbdir/dbip-city-lite.mmdb"
stamp="$dbdir/portfolio-city-release"
if [[ -s "$database" && -f "$stamp" ]] && [[ "$(cat "$stamp")" == "$release" ]]; then
    exit 0
fi
install -d "$dbdir"
work="$(mktemp -d "$dbdir/.portfolio-city.XXXXXX")"
trap 'rm -rf -- "$work"' EXIT
curl --fail --silent --show-error --location --retry 2 --connect-timeout 10 --max-time 240 \
    "https://download.db-ip.com/free/dbip-city-lite-$release.mmdb.gz" | gzip -dc > "$work/city.mmdb"
python3 - "$work/city.mmdb" <<'PY'
import sys
with open(sys.argv[1], 'rb') as db:
    db.seek(-131072, 2)
    metadata = db.read().rsplit(b'\xab\xcd\xefMaxMind.com', 1)
    if len(metadata) != 2 or b'city' not in metadata[1].lower():
        sys.exit('Downloaded file is not a city MMDB')
PY
chmod 644 "$work/city.mmdb"
mv -f "$work/city.mmdb" "$database"
printf '%s\n' "$release" > "$work/release"
mv -f "$work/release" "$stamp"
