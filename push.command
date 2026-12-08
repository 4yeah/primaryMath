#!/bin/bash
# 小学数学口算 · 一键推送脚本
# 用法：在 Finder 中双击本文件；或在终端执行 ./push.command "自定义提交信息"

cd "$(dirname "$0")" || exit 1

PROXY="http://127.0.0.1:9567"
SITE="https://4yeah.github.io/primaryMath/"

pause() {
  if [ -t 0 ]; then
    echo ""
    read -n 1 -s -r -p "按任意键关闭窗口..."
    echo ""
  fi
}

echo "================================================"
echo "  小学数学口算 · 一键推送"
echo "================================================"
echo ""

# 1. 检查 Git 仓库
if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "❌ 当前目录不是 Git 仓库：$(pwd)"
  pause
  exit 1
fi

BRANCH=$(git rev-parse --abbrev-ref HEAD)
echo "分支：$BRANCH"

# 2. 提交本地改动
if [ -n "$(git status --porcelain)" ]; then
  echo ""
  echo "--- 检测到以下改动 ---"
  git status --short
  echo ""

  # 自动写入页面构建号，首页据此判断拿到的是不是最新页面
  BUILD_TAG=$(date '+%m-%d %H:%M')
  perl -pi -e "s/(<meta name=\"app-build\" content=\")[^\"]*(\")/\${1}$BUILD_TAG\${2}/" index.html 2>/dev/null || true

  if [ -n "$1" ]; then
    MSG="$1"
  else
    FILES=$(git status --porcelain | sed 's/^...//' | sort -u | paste -s -d, -)
    TIME=$(date '+%Y-%m-%d %H:%M')
    if [ -n "$FILES" ]; then
      MSG="更新 $TIME ($FILES)"
    else
      MSG="更新 $TIME"
    fi
  fi

  echo "提交信息：$MSG"
  git add -A
  if ! git commit -m "$MSG"; then
    echo ""
    echo "❌ 提交失败，已中止推送"
    pause
    exit 1
  fi
else
  echo "没有待提交的改动"
fi

# 3. 推送到远程（直连失败自动改走本地代理）
echo ""
echo "--- 推送到 origin/$BRANCH ---"

if git push origin "$BRANCH" >/dev/null 2>&1; then
  echo "✅ 推送成功（直连）"
elif git -c http.proxy="$PROXY" -c https.proxy="$PROXY" push origin "$BRANCH"; then
  echo "✅ 推送成功 (代理 $PROXY)"
else
  echo ""
  echo "❌ 推送失败，请检查网络 / 代理 / 远程仓库权限"
  echo "   提交已保存在本地，网络恢复后再次双击本脚本即可重试"
  pause
  exit 1
fi

echo ""
echo "远程已更新：$(git rev-parse --short HEAD)  $BRANCH"
echo "线上地址：$SITE"
echo "（GitHub Pages 约 1-2 分钟构建生效，若仍是旧页面请强制刷新）"

pause
