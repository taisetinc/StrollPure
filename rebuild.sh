#!/bin/bash
set -e
cd /home/team/shared/site
echo "Building..."
bun run build
echo "Build done. Starting server..."
bun run serve.ts
