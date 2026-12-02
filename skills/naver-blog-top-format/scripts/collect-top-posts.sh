#!/bin/bash
# 사용법: collect-top-posts.sh <저장 폴더> <검색어1> [검색어2 ...]
# 네이버 블로그 검색 상위 글(검색어마다 5개)의 형식을 재서 <저장 폴더>/naver-top-posts-<날짜>.json으로 저장한다.
# ego-browser CLI가 필요하다. 특정 브라우저 프로필을 쓰려면 환경 변수 BROWSER_PROFILE에 프로필 이름을 넣는다(선택).
set -euo pipefail
[ $# -ge 2 ] || { echo "사용법: collect-top-posts.sh <저장 폴더> <검색어1> [검색어2 ...]" >&2; exit 2; }
command -v ego-browser >/dev/null || { echo "ego-browser CLI가 필요합니다." >&2; exit 3; }
HERE="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$1"
OUT="$(cd "$1" && pwd)"
shift
python3 - "$HERE/collect-top-posts.js" "$OUT" "${BROWSER_PROFILE:-}" "$@" <<'PY' | ego-browser nodejs
import sys, json
tpl, out, profile, keys = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
s = open(tpl, encoding="utf-8").read()
for k, v in (("__OUT__", out), ("__KEYS__", keys), ("__PROFILE__", profile)): s = s.replace(k, json.dumps(v, ensure_ascii=False))
sys.stdout.write(s)
PY
