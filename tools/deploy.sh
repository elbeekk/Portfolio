#!/usr/bin/env bash
# Deploys site/ to the Vultr server and (re)installs the nginx site config.
# Safe for the other sites on the server: the config is tested with `nginx -t`
# before nginx is reloaded. The visit notifier uses separate portfolio config.
#
#   tools/deploy.sh            upload files + nginx config
#   tools/deploy.sh --https    also request/renew the Let's Encrypt certificate
set -euo pipefail
cd "$(dirname "$0")/.."

HOST="${HOST:-educonsulting-server}"
DOMAIN="elbek-mirzamakhmudov.uz"
WEBROOT="/var/www/$DOMAIN"
CONF="deploy/nginx/$DOMAIN.conf"

# Build the EN / RU / UZ pages from src/ (also stamps fresh asset versions).
# Needs the public contact email: PORTFOLIO_EMAIL or src/contact.local.
python3 tools/build_i18n.py || exit 1
if grep -q "you@example.com" site/index.html; then echo "Refusing to deploy a test build (placeholder email)."; exit 1; fi

echo "→ Uploading site/ to $HOST:$WEBROOT"
ssh "$HOST" "mkdir -p '$WEBROOT'"
rsync -az --delete \
  --filter='P /indexnow-*.txt' --filter='P /google*.html' \
  --exclude '.DS_Store' --exclude '_headers' --exclude 'og-card.html' \
  site/ "$HOST:$WEBROOT/"
ssh "$HOST" "chown -R root:root '$WEBROOT' && chmod -R u=rwX,go=rX '$WEBROOT'"

# Install the config only if this site has no certbot-managed HTTPS yet;
# afterwards certbot owns the live file, so don't overwrite it.
if ssh "$HOST" "grep -q 'managed by Certbot' /etc/nginx/sites-available/$DOMAIN 2>/dev/null"; then
  echo "→ Using the Certbot-managed HTTPS configuration"
else
  echo "→ Installing nginx config"
  scp -q "$CONF" "$HOST:/etc/nginx/sites-available/$DOMAIN"
  ssh "$HOST" "ln -sf /etc/nginx/sites-available/$DOMAIN /etc/nginx/sites-enabled/$DOMAIN"
fi

if ssh "$HOST" 'test -s /etc/portfolio-visit-alerts/telegram.json'; then
  echo "→ Installing the portfolio visit notifier"
  VISITS_DIR=/usr/local/share/portfolio-visit-alerts
  ssh "$HOST" "install -d -m 0755 '$VISITS_DIR'"
  rsync -az --exclude '__pycache__' deploy/visits/ "$HOST:$VISITS_DIR/"
  ssh "$HOST" "bash '$VISITS_DIR/install.sh'"
fi

echo "→ Testing nginx config"
ssh "$HOST" "nginx -t" || { echo "nginx -t failed — NOT reloading. Other sites are unaffected."; exit 1; }
ssh "$HOST" "systemctl reload nginx"
echo "→ nginx reloaded"

if [ "${1:-}" = "--https" ]; then
  echo "→ Requesting HTTPS certificate"
  # Uses the server's existing certbot account (already used for the other sites).
  ssh "$HOST" "certbot --nginx -d $DOMAIN -d www.$DOMAIN --redirect --non-interactive --keep-until-expiring"
fi

echo "✓ Deployed. Check: curl -sI http://$DOMAIN/"
