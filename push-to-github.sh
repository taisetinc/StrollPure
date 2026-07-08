#!/bin/bash
set -e
cd /home/team/shared/site
git remote add origin https://github.com/taisetinc/StrollPure.git
git push -u origin main 2>&1
echo "EXIT_CODE=$?"