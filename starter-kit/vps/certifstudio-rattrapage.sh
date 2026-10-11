#!/bin/sh
# Daily Chariow catch-up for Certifstudio (was a Vercel cron at 06:00 UTC)
curl -fsS -m 120 -H "Authorization: Bearer $(cat /root/.certifstudio-cron-secret)" https://certifstudio.terravidhal.me/api/cron/rattrapage
echo " $(date -Is)"
