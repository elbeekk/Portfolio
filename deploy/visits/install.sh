#!/usr/bin/env bash
# Run on the portfolio host after the deployment uploads this directory.
set -euo pipefail
cd "$(dirname "$0")"

vhost=/etc/nginx/sites-available/elbek-mirzamakhmudov.uz
http=/etc/nginx/conf.d/portfolio-visit-alerts.conf
snippet=/etc/nginx/snippets/portfolio-visits/visitor.conf
runtime=/usr/local/lib/portfolio-visit-alerts
unit=portfolio-visit-alerts
units=/etc/systemd/system
include='include /etc/nginx/snippets/portfolio-visits/*.conf;'

test -s /etc/portfolio-visit-alerts/telegram.json
if [[ ! -s /var/lib/dbip/dbip-city-lite.mmdb ]]; then
    bash refresh-city.sh
fi
install -m 0755 refresh-city.sh /etc/cron.weekly/portfolio-visit-city
install -d -m 0755 "$runtime" "$(dirname "$snippet")"
update_service=0
update_socket=0
if ! cmp -s notify.py "$runtime/notify.py" || ! cmp -s "$unit.service" "$units/$unit.service"; then
    update_service=1
fi
if ! cmp -s "$unit.socket" "$units/$unit.socket"; then
    update_socket=1
fi
install -m 0644 notify.py "$runtime/notify.py"
install -m 0644 "$unit.service" "$unit.socket" "$units/"
systemctl daemon-reload
systemctl enable "$unit.socket" "$unit.service"
if (( update_socket )); then
    systemctl stop "$unit.service" "$unit.socket"
fi
systemctl start "$unit.socket"
if (( update_service || update_socket )); then
    systemctl restart "$unit.service"
else
    systemctl start "$unit.service"
fi

# Certbot and the app demos share this vhost. Insert only the portfolio page include.
if grep -Fq "$include" "$vhost" && cmp -s http.conf "$http" && cmp -s location.conf "$snippet"; then
    exit 0
fi
backup_root=/var/backups/elbek-mirzamakhmudov.uz
install -d -m 0700 "$backup_root"
backup="$(mktemp -d "$backup_root/visit-config.XXXXXXXX")"
cp -p "$vhost" "$backup/vhost"
[[ ! -f "$http" ]] || cp -p "$http" "$backup/http"
[[ ! -f "$snippet" ]] || cp -p "$snippet" "$backup/snippet"
restore_config() {
    cp -p "$backup/vhost" "$vhost"
    if [[ -f "$backup/http" ]]; then cp -p "$backup/http" "$http"; else rm -f "$http"; fi
    if [[ -f "$backup/snippet" ]]; then cp -p "$backup/snippet" "$snippet"; else rm -f "$snippet"; fi
}
trap 'restore_config' ERR
if ! grep -Fq "$include" "$vhost"; then
    awk -v directive="$include" '
        /^[[:space:]]*location \/[[:space:]]*\{[[:space:]]*$/ {
            print; print "        " directive; count++; next
        }
        { print }
        END { if (count != 1) exit 1 }
    ' "$vhost" > "$backup/new-vhost"
    install -m 0644 "$backup/new-vhost" "$vhost"
fi
install -m 0644 http.conf "$http"
install -m 0644 location.conf "$snippet"
nginx -t
trap - ERR
