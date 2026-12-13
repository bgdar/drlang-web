
#!/bin/bash
set -e

pr="web-production"

read -rp "Hati-hati! Ini akan menimpa branch $pr di GitHub. Pastikan kode sudah di-commit dan di simpan ke Github Dahulu. Lanjut? (y/n): " confirm
case $confirm in
  [Yy]* ) echo "Memulai proses deploy..." ;;
  * ) echo "Dibatalkan."; exit 1 ;;
esac

echo "Building project..."
pnpm run build

if [ ! -d "dist" ]; then
  echo "Error: Folder dist/ tidak ditemukan!"
  exit 1
fi

git branch -D "$pr" 2>/dev/null || true

echo "Membuat orphan branch $pr..."
git checkout --orphan "$pr"

git rm -rf --cached . >/dev/null 2>&1

mv dist /tmp/dist_build_temp
find . -maxdepth 1 ! -name '.git' ! -name '.' -exec rm -rf {} +
cp -r /tmp/dist_build_temp/. .
rm -rf /tmp/dist_build_temp

today=$(date "+%A, %d %B %Y")
echo "Commit dan push ke GitHub..."
git add .
git commit -m "Deploy production build $today"
git push origin "$pr" --force

echo "Kembali ke branch main..."
git switch -f main
