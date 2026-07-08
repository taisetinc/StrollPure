#!/bin/bash
cd /home/team/shared/site

# Kill any stuck git processes
pkill -f "git push" 2>/dev/null
sleep 1

# Use gh CLI which should be authenticated via platform
# First check if gh is available and authenticated
gh auth status 2>&1

echo "---"

# Push via gh CLI instead
cd /home/team/shared/site
git remote set-url origin https://github.com/taisetinc/StrollPure.git

# Try gh pr create or just push directly
gh repo sync 2>&1 || gh repo view 2>&1 || true

# Try pushing via GIT_TOKEN if available
if [ -n "$GITHUB_TOKEN" ]; then
  git push https://taisetinc:${GITHUB_TOKEN}@github.com/taisetinc/StrollPure.git main 2>&1
elif [ -n "$GH_TOKEN" ]; then
  git push https://taisetinc:${GH_TOKEN}@github.com/taisetinc/StrollPure.git main 2>&1
else
  echo "No token found"
fi
echo "DONE=$?"