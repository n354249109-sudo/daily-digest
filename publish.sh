#!/bin/bash
set -e
cd "$(dirname "$0")"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "还没有初始化 Git 仓库，请先按 README 完成首次绑定。"
  exit 1
fi

git add .
if git diff --cached --quiet; then
  echo "没有检测到新更新，无需推送。"
  exit 0
fi

TODAY=$(date +"%Y-%m-%d")
git commit -m "Update daily digest: ${TODAY}"
git push origin main
echo "✅ 已推送到 GitHub Pages！大约 30 秒后刷新手机网址即可看到最新一期。"
