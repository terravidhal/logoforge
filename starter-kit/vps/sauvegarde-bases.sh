#!/bin/bash
# Nightly dump of the three Neon databases to Cloudflare R2, kept 30 days.
# Secrets live in /root/.sauvegardes.env (600). On failure, an e-mail goes out through Resend.
set -uo pipefail
set -a; . /root/.sauvegardes.env; set +a

DAY=$(date -u +%Y-%m-%d)
WORK=/var/backups/bases
mkdir -p "$WORK"; rm -f "$WORK"/*.dump
errors=""

for app in certifstudio cvmalin blockforge; do
  var="DB_${app^^}"
  url=$(printf '%s' "${!var}" | sed 's/-pooler\././')   # pg_dump needs a direct connection, not the pooler
  if docker run --rm -v "$WORK":/out postgres:18-alpine \
       pg_dump "$url" --format=custom --no-owner --no-acl --file="/out/$app.dump" \
     && [ -s "$WORK/$app.dump" ]; then
    echo "$(date -Is) $app : $(du -h "$WORK/$app.dump" | cut -f1)"
  else
    errors="$errors $app"
  fi
done

rclone() {
  docker run --rm -v "$WORK":/data \
    -e RCLONE_CONFIG_R2_TYPE=s3 -e RCLONE_CONFIG_R2_PROVIDER=Cloudflare \
    -e RCLONE_CONFIG_R2_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID" \
    -e RCLONE_CONFIG_R2_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY" \
    -e RCLONE_CONFIG_R2_ENDPOINT="$R2_ENDPOINT" \
    -e RCLONE_S3_NO_CHECK_BUCKET=true \
    rclone/rclone "$@"
}

if ls "$WORK"/*.dump >/dev/null 2>&1; then
  rclone copy /data "r2:$R2_BUCKET/$DAY" || errors="$errors envoi-R2"
fi
rclone delete --min-age 30d "r2:$R2_BUCKET" || errors="$errors nettoyage-R2"

if [ -n "$errors" ]; then
  echo "$(date -Is) ÉCHEC :$errors"
  curl -fsS https://api.resend.com/emails \
    -H "Authorization: Bearer $RESEND_API_KEY" -H "Content-Type: application/json" \
    -d "{\"from\":\"Sauvegardes VPS <coolify@terravidhal.me>\",\"to\":[\"$ALERT_TO\"],\"subject\":\"Sauvegarde des bases en échec ($DAY)\",\"text\":\"La sauvegarde de cette nuit a échoué pour :$errors.\nJournal : /var/log/sauvegarde-bases.log sur le VPS.\"}" >/dev/null
  exit 1
fi
echo "$(date -Is) OK, envoyé dans $R2_BUCKET/$DAY"
