#!/usr/bin/env bash
# RIKI — VPS'dagi botni yangilash (.env va riki_data.json SAQLANADI).
# Ishlatish: yangi riki papkasini serverga yuklang, keyin:  sudo bash riki/deploy/update.sh
set -euo pipefail
APP=/opt/riki
SRC="$(cd "$(dirname "$0")/.." && pwd)"
# Stage the static training preview independently from the bot and its data.
# This does not replace the production web host or restart the bot.
if [[ "${1:-}" == "--preview" ]]; then
  PREVIEW=/opt/riki-preview
  STAGE="$(mktemp -d /opt/.riki-preview.XXXXXX)"
  trap 'rm -rf -- "$STAGE"' EXIT
  chmod 755 "$STAGE"
  install -d -m 755 "$STAGE/tools"
  for f in index.html catalog.json icon.png; do
    install -m 644 "$SRC/$f" "$STAGE/$f"
  done
  for d in assets css js; do
    cp -a "$SRC/$d" "$STAGE/"
  done
  install -m 644 "$SRC/tools/local_points_preview.py" "$STAGE/tools/local_points_preview.py"
  git -C "$SRC" rev-parse --verify HEAD > "$STAGE/.riki-build" 2>/dev/null || rm -f "$STAGE/.riki-build"
  # No .env, bot token, user database or wallet backend is copied.
  if [[ -e "$PREVIEW" ]]; then
    mv "$PREVIEW" "$PREVIEW.backup.$(date +%Y%m%d-%H%M%S)-$$"
  fi
  mv "$STAGE" "$PREVIEW"
  trap - EXIT
  echo "Training preview staged: $PREVIEW"
  echo "Run as a non-root user: python3 $PREVIEW/tools/local_points_preview.py --port 8765"
  echo "Optional dedicated service: install -m 644 $SRC/deploy/riki-training.service /etc/systemd/system/riki-training.service"
  exit 0
fi
[ -d "$APP" ] || { echo "❌ $APP topilmadi. Avval: sudo bash deploy/install.sh"; exit 1; }
STAMP=$(date +%Y%m%d-%H%M%S)
mkdir -p "$APP/backup"
[ -f "$APP/riki_data.json" ] && cp "$APP/riki_data.json" "$APP/backup/riki_data-$STAMP.json"
cp "$APP/bot.py" "$APP/backup/bot-$STAMP.py" 2>/dev/null || true
# faqat kod fayllari — .env va riki_data.json ga tegilmaydi
cp "$SRC/bot.py" "$SRC/requirements.txt" "$SRC/.env.example" "$APP/"
cp -r "$SRC/deploy" "$APP/"
"$APP/venv/bin/pip" install -q -r "$APP/requirements.txt"
chown -R riki:riki "$APP"
systemctl restart riki-bot
sleep 2
systemctl --no-pager --lines=0 status riki-bot | head -3
echo "✅ Yangilandi. Zaxira: $APP/backup/  ·  loglar: journalctl -u riki-bot -f"
