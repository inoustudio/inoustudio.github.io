#!/usr/bin/env bash
# 홈페이지와 시안(a, b, c)을 함께 만듭니다.
set -euo pipefail
bundle exec jekyll build "$@"
for v in a b c; do
  [ -d "variants/$v" ] || continue
  rm -rf "variants/$v/_projects"
  cp -r _projects "variants/$v/_projects"
  mkdir -p "variants/$v/_data"
  cp _data/contact.yml _data/categories.yml "variants/$v/_data/"
  bundle exec jekyll build -s "variants/$v" -d "_site/$v" --baseurl "/$v" "$@"
done
