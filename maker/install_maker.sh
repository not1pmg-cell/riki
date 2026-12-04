#!/usr/bin/env bash
# RIKI Maker o'rnatish (VPS, root). Asosiy RIKI bot (/opt/riki, riki-bot.service) o'zgarmay ishlashda davom etadi.
#   curl -sL https://raw.githubusercontent.com/not1pmg-cell/riki/ui-from-video/maker/install_maker.sh | sudo bash
set -euo pipefail
BR="${BR:-ui-from-video}"
CODE=/opt/riki MK=/opt/riki-maker BOTS=/opt/riki-bots
[ -x "$CODE/venv/bin/python" ] || { echo "❌ $CODE/venv yo'q — avval asosiy RIKI o'rnatilgan bo'lishi kerak"; exit 1; }
id riki >/dev/null 2>&1 || useradd -r -s /usr/sbin/nologin riki

echo "⬇️  kod ($BR) yuklanmoqda..."
TMP=$(mktemp -d); curl -sL "https://github.com/not1pmg-cell/riki/archive/refs/heads/$BR.tar.gz" | tar xz -C "$TMP"
SRC=$(ls -d "$TMP"/riki-*)
mkdir -p "$CODE/backup" && cp "$CODE"/*.py "$CODE/backup/" 2>/dev/null || true
cp "$SRC"/{bot,games,wallet,tasks,admin_i18n}.py "$SRC/catalog.json" "$CODE/"
mkdir -p "$CODE/js" && cp "$SRC/js/boxdata.js" "$CODE/js/"
"$CODE/venv/bin/pip" install -q -r "$SRC/requirements.txt"
mkdir -p "$MK" "$BOTS"; cp "$SRC/maker/maker.py" "$SRC/maker/banner.jpg" "$MK/"
rm -rf "$TMP"

if [ ! -f "$MK/.env" ]; then
  read -rp "Maker bot tokeni (@BotFather, YANGI bot): " TOK </dev/tty
  read -rp "Superadmin Telegram ID (vergul bilan): " SA </dev/tty
  printf 'MAKER_TOKEN=%s\nSUPER_ADMINS=%s\nMAX_PER_USER=3\n' "$TOK" "$SA" > "$MK/.env"
fi
chmod 600 "$MK/.env"; chown -R riki:riki "$CODE" "$BOTS"; chmod 750 "$BOTS"

cat > /etc/systemd/system/riki@.service <<'EOF'
[Unit]
Description=RIKI bot %i (maker)
After=network-online.target riki-maker.service
[Service]
User=riki
WorkingDirectory=/opt/riki-bots/%i
ExecStart=/opt/riki/venv/bin/python /opt/riki/bot.py
Restart=always
RestartSec=5
Environment=PYTHONUNBUFFERED=1
MemoryMax=400M
[Install]
WantedBy=multi-user.target
EOF

cat > /etc/systemd/system/riki-maker.service <<'EOF'
[Unit]
Description=RIKI Maker (bot fabrikasi + proksi)
After=network-online.target
[Service]
WorkingDirectory=/opt/riki-maker
ExecStart=/opt/riki/venv/bin/python /opt/riki-maker/maker.py
Restart=always
RestartSec=3
Environment=PYTHONUNBUFFERED=1
[Install]
WantedBy=multi-user.target
EOF

CF=$(command -v cloudflared || echo /usr/local/bin/cloudflared)
cat > /etc/systemd/system/riki-maker-tunnel.service <<EOF
[Unit]
Description=RIKI Maker cloudflared tunnel (:8190)
After=network-online.target riki-maker.service
[Service]
User=riki
ExecStart=$CF tunnel --no-autoupdate --url http://localhost:8190 --metrics 127.0.0.1:45679
Restart=always
RestartSec=5
[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable --now riki-maker riki-maker-tunnel
systemctl restart riki-bot        # asosiy bot ham yangi kodda
sleep 4
systemctl --no-pager --lines=0 status riki-maker riki-maker-tunnel riki-bot | grep -E "●|Active"
echo "✅ Tayyor. Maker botga /start yozing. Loglar: journalctl -u riki-maker -f"
