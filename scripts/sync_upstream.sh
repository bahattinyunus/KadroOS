#!/usr/bin/env bash
set -euo pipefail

echo "KadroOS upstream açık kaynak repoları çekiliyor (shallow --depth 1)..."
git submodule sync --recursive
git submodule update --init --depth 1
git submodule status
echo "Tamamlandı."
