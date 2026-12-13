#!/usr/bin/env bash
# RIKI — maker.py ostida ishlayotgan barcha RIKI botlarni GitHub'dagi yangi kodga yangilaydi.
# .env, riki_data*.json va tonconnect-manifest.json SAQLANADI. Har bot papkasiga zaxira olinadi.
# Ishlatish (VPS'da, root):
#   curl -sL https://raw.githubusercontent.com/not1pmg-cell/riki/ui-from-video/deploy/maker_update.sh | bash
set -euo pipefail
BR="${1:-ui-from-video}"
TMP=$(mktemp -d)
echo "⬇️  $BR yuklanmoqda..."
curl -sL "https://github.com/not1pmg-cell/riki/archive/refs/heads/$BR.tar.gz" | tar xz -C "$TMP"
SRC=$(ls -d "$TMP"/riki-*)
STAMP=$(date +%Y%m%d-%H%M%S)
DIRS=()
for pid in $(pgrep -f "bot\.py" || true); do
  cwd=$(readlink "/proc/$pid/cwd" 2>/dev/null) || continue
  arg=$(tr '\0' '\n' < "/proc/$pid/cmdline" | grep -m1 'bot\.py$' || true)
  [ -n "$arg" ] || continue
  case "$arg" in /*) f="$arg" ;; *) f="$cwd/$arg" ;; esac
  d=$(dirname "$(readlink -f "$f")")
  # faqat RIKI botlari (games.py + wallet.py bor va bot.py'da API_URL_FILE bor)
  [ -f "$d/games.py" ] && [ -f "$d/wallet.py" ] && grep -q "API_URL_FILE" "$d/bot.py" || continue
  [[ " ${DIRS[*]-} " == *" $d "* ]] && continue
  DIRS+=("$d")
  echo "🔄 $d  (pid $pid)"
  mkdir -p "$d/backup"
  tar -C "$d" --exclude=./backup --exclude=./venv -czf "$d/backup/code-$STAMP.tgz" \
      bot.py games.py wallet.py index.html js assets vendor boxes.json catalog.json 2>/dev/null || true
  tar -C "$SRC" --exclude=./.env --exclude='./riki_data*.json' --exclude=./tonconnect-manifest.json \
      --exclude='./frames*' --exclude=./compare --exclude=./measurements --exclude=./tools \
      -cf - . | tar -C "$d" -xf -
  [ -f "$d/requirements.txt" ] && { py=$(readlink "/proc/$pid/exe"); "$py" -m pip install -q -r "$d/requirements.txt" 2>/dev/null || true; }
  kill "$pid" || true
done
rm -rf "$TMP"
[ ${#DIRS[@]} -gt 0 ] || { echo "❌ Ishlayotgan RIKI bot topilmadi (ps aux | grep bot.py bilan tekshiring)"; exit 1; }
sleep 6
for d in "${DIRS[@]}"; do
  if pgrep -f "bot\.py" | while read p; do [ "$(readlink /proc/$p/cwd)" = "$d" ] && echo y; done | grep -q y; then
    echo "✅ $d — qayta ishga tushdi"
  else
    echo "⚠️  $d — o'zi qayta yonmadi. maker'ni qayta ishga tushiring:"
    systemctl list-units --type=service --no-legend 2>/dev/null | grep -i maker | awk '{print "   systemctl restart "$1}'
  fi
done
