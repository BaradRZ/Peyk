#!/usr/bin/env bash
# اجرا:  bash setup.sh      (نیاز: git, node 18+, pnpm, و فیلترشکن روشن برای دانلودها)
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"

[ -d tweb ] || git clone --depth 1 https://github.com/morethanwords/tweb.git
cd tweb
pnpm install
pnpm build

OUT=""
for d in public dist build; do
  [ -f "$d/index.html" ] && OUT="$d" && break
done
[ -n "$OUT" ] || { echo "پوشهٔ خروجی build پیدا نشد"; exit 1; }

rm -rf "$HERE/site"; cp -r "$OUT" "$HERE/site"
cd "$HERE"

# پچ: قبل از هر فایل جاوااسکریپت، کد تغییر آدرس WebSocket رو میذاره
# (چون mtproto داخل Web Worker اجرا میشه، همهٔ فایل‌های js پچ میشن)
for f in $(find site -name '*.js'); do
  cat ws-patch.js "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done

echo "پچ انجام شد. حالا دیپلوی:"
npx wrangler deploy
