#!/usr/bin/env bash
# Checks that this computer, and then your roombook repo, are ready. Installs nothing and changes no settings.
#
#   bash setup/check-setup.sh                          step 1: only the computer
#   bash setup/check-setup.sh ../roombook-py           step 2: the computer and your repo (or ../roombook-ts)
#   bash setup/check-setup.sh ../roombook-py --report  step 3: the same, and write setup-report.txt into your repo
#
# Run it in Git Bash (Windows) or Terminal (Mac/Linux), from the kinneret-guide folder.
COURSE_ORG="matan-ai-kinneret"
repo=""
report=0
for a in "$@"; do
  case "$a" in
    --report) report=1 ;;
    -*) echo "unknown option: $a"; exit 2 ;;
    *) repo="$a" ;;
  esac
done
if [ "$report" = 1 ] && [ -z "$repo" ]; then
  echo "--report needs a repo folder, for example: bash setup/check-setup.sh ../roombook-py --report"
  exit 2
fi

fail=0
lines=""
if [ -t 1 ]; then G='\033[32m'; R='\033[31m'; N='\033[0m'; else G=''; R=''; N=''; fi
ok()  { printf "${G}[ OK ]${N} %s\n" "$1"; lines="$lines[ OK ] $1"$'\n'; }
bad() { printf "${R}[FAIL]${N} %s\n       fix: %s\n" "$1" "$2"; lines="$lines[FAIL] $1"$'\n'; fail=$((fail + 1)); }
have() { command -v "$1" >/dev/null 2>&1; }
ver() { "$@" 2>&1 | tr -d '\r' | head -1; }
lower() { tr -d '\r' | tr '[:upper:]' '[:lower:]'; }

# ---- the computer
case "$(uname -s)" in
  MINGW*|MSYS*) ok "terminal: Git Bash" ;;
  Darwin) ok "terminal: macOS" ;;
  Linux)
    if grep -qi microsoft /proc/version 2>/dev/null; then
      bad "this is WSL, not Git Bash" "in the VS Code Terminal panel, click the arrow next to + and choose Git Bash"
    else ok "terminal: Linux"; fi ;;
  *) ok "terminal: $(uname -s)" ;;
esac
if have git; then ok "$(ver git --version)"; else bad "git not found" "README.md, part 1"; fi
if [ -n "$(git config --global user.name)" ]; then ok "git user.name is set"
else bad "git user.name is not set" "README.md, part 3"; fi
if [ -n "$(git config --global user.email)" ]; then ok "git user.email is set"
else bad "git user.email is not set" "README.md, part 3"; fi
# Git for Windows sets pull.rebase by itself, Git on a Mac does not: there "git pull" stops when both sides have commits.
if [ -n "$(git config pull.rebase 2>/dev/null)" ]; then ok "git pull is configured"
else bad "git pull is not configured" "git config --global pull.rebase false"; fi
if ! have gh; then bad "GitHub CLI (gh) not found" "README.md, part 1, then open a NEW terminal"
elif ! gh auth status --hostname github.com >/dev/null 2>&1; then bad "gh is not signed in to GitHub" "gh auth login"
else ok "gh is signed in to GitHub"; fi
if have code; then ok "VS Code: $(ver code --version)"
else bad "the code command was not found" "install VS Code and open a NEW terminal (Mac: Command Palette, Install 'code' command in PATH)"; fi
if have claude; then
  ok "Claude Code: $(ver claude --version)"
  if claude auth status >/dev/null 2>&1; then ok "Claude Code is signed in"
  else bad "Claude Code is not signed in" "run: claude    sign in, then type /exit"; fi
else bad "claude not found" "README.md, part 1, then open a NEW terminal"; fi

# Python is for everyone: the arena is written in Python. The Microsoft Store stub does not run, so it is skipped.
py=""
for c in python python3; do
  if [ -z "$py" ] && "$c" -c 'import sys; sys.exit(sys.version_info < (3, 11))' >/dev/null 2>&1; then py=$c; fi
done
if [ -n "$py" ]; then
  ok "$(ver "$py" --version) (command: $py)"
  if "$py" -c 'import venv, ensurepip' >/dev/null 2>&1; then ok "Python venv and pip are available"
  else bad "Python has no venv or pip" "reinstall Python from python.org (Linux: install python3-venv)"; fi
else
  bad "Python 3.11 or newer not found" "README.md, part 1; on Windows tick 'Add python.exe to PATH', then open a NEW terminal"
fi

check_node() {
  if ! have node; then bad "node not found" "README.md, part 1 (TypeScript only), then open a NEW terminal"; return 1; fi
  if [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
    bad "node $(ver node --version) is too old" "install Node.js 20 or newer"; return 1
  fi
  ok "node $(ver node --version)"
}
if [ -z "$repo" ]; then
  if have node; then check_node; else echo "[info] node is not installed. Fine for Python; TypeScript pairs need it."; fi
fi

guide=$(cd "$(dirname "$0")/.." && pwd)
repo_given=0
repo_dir=""
if [ -n "$repo" ]; then repo_given=1; fi

# ---- the roombook repo
if [ -n "$repo" ]; then
  if ! cd "$repo" 2>/dev/null; then
    bad "folder not found: $repo" "clone it first (README.md, part 5)"; repo=""
  elif [ ! -e .git ]; then
    bad "$repo is not a git repo" "clone it with git, do not download it (README.md, part 5)"; repo=""
  fi
fi
if [ -n "$repo" ]; then
  repo_dir=$PWD
  lang=""
  if [ -f pyproject.toml ] && [ -d src/roombook ]; then lang=py
  elif [ -f package.json ] && [ -f src/cli.ts ]; then lang=ts; fi
  if [ -z "$lang" ]; then bad "this is not a roombook repo" "point to your roombook-py or roombook-ts folder"
  else ok "repo: roombook-$lang"; fi

  # GitHub names are not case sensitive, so compare in lower case.
  course_url="https://github.com/$COURSE_ORG/roombook-${lang:-py}.git"
  course=$(git remote get-url course 2>/dev/null | lower)
  case "${course%.git}" in
    *github.com[:/]$COURSE_ORG/roombook-${lang:-py}) ok "remote course: the lecturer's repo" ;;
    "") bad "remote course is missing" "git remote add course $course_url" ;;
    *) bad "remote course is wrong" "git remote set-url course $course_url" ;;
  esac
  slug=""
  mine=$(git remote get-url origin 2>/dev/null)
  case "$(echo "$mine" | lower)" in
    "") bad "remote origin is missing" "README.md, part 5" ;;
    *github.com[:/]$COURSE_ORG/*) bad "remote origin is the lecturer's repo, not yours" "README.md, part 5" ;;
    *) ok "remote origin: your repo"
       slug=$(echo "$mine" | sed -E 's#.*github\.com[:/]##; s#\.git$##') ;;
  esac
  if [ -n "$slug" ]; then
    if git push --dry-run -q origin HEAD:refs/heads/setup-check >/dev/null 2>&1; then ok "you can push to origin"
    else bad "cannot push to origin" "gh auth setup-git    and check that the repo exists on GitHub"; fi
    if git ls-remote --exit-code origin refs/heads/main >/dev/null 2>&1; then ok "main is on GitHub"
    else bad "main is not on GitHub yet" "git push -u origin main"; fi
    if [ "$(gh repo set-default --view 2>/dev/null | lower)" = "$(echo "$slug" | lower)" ]; then ok "gh works on your repo"
    else bad "gh may open pull requests in the wrong repo" "gh repo set-default $slug"; fi
  fi

  if [ "$lang" = py ]; then
    # The repo's own environment, whether or not it is active in this terminal.
    vpy=""
    for c in .venv/Scripts/python.exe .venv/bin/python; do
      if [ -z "$vpy" ] && [ -x "$c" ]; then vpy="$c"; fi
    done
    if [ -z "$vpy" ]; then bad "there is no .venv folder in the repo" "README.md, part 6"
    elif ! "$vpy" -c 'import pytest, roombook' >/dev/null 2>&1; then bad "the project is not installed in .venv" "README.md, part 6"
    elif out=$("$vpy" -m pytest -q 2>&1); then ok "tests: $(echo "$out" | tail -1 | tr -d '\r' | sed 's/ in .*//')"
    else bad "the tests do not pass" "python -m pytest -q    and read the first error"; fi
  elif [ "$lang" = ts ] && check_node; then
    if [ ! -d node_modules ]; then bad "node_modules is missing" "npm install"
    elif npm test >/dev/null 2>&1; then ok "tests: npm test passed"
    else bad "the tests do not pass" "npm test    and read the first error"; fi
  fi
fi

# ---- the arena, next to the guide (only together with a repo: the first run comes before it is cloned)
if [ "$repo_given" = 1 ]; then
  if ! cd "$guide/../kinneret-arena" 2>/dev/null || [ ! -e .git ]; then bad "there is no kinneret-arena clone next to the guide" "README.md, part 7"
  else
    apy=""
    for c in .venv/Scripts/python.exe .venv/bin/python; do
      if [ -z "$apy" ] && [ -x "$c" ]; then apy="$c"; fi
    done
    if [ -z "$apy" ]; then bad "there is no .venv folder in kinneret-arena" "README.md, part 7"
    else
      tmp=$(mktemp -d)
      if "$apy" -m kinneret_arena.run --player naive=bot:naive --player greedy=bot:greedy --rounds 1 --seed 1 --out "$tmp" 2>/dev/null | tail -1 | grep -q 'conformance: ok'; then ok "arena: a bot match works"
      else bad "the arena does not run" "README.md, part 7, from the pip install line"; fi
      rm -rf "$tmp"
    fi
  fi
  if [ -n "$repo_dir" ]; then cd "$repo_dir"; fi
fi

if [ "$fail" -eq 0 ]; then verdict="READY"; else verdict="NOT READY ($fail to fix)"; fi
if [ "$report" = 1 ] && [ -n "$repo" ]; then
  # Only versions and pass/fail. No names, emails or paths: the repo is public.
  { echo "setup-report v1"; echo "result: $verdict"; echo "date: $(date -u +%Y-%m-%d)"; echo; printf '%s' "$lines"; } > setup-report.txt
  echo
  echo "wrote setup-report.txt into your repo: commit it and push it (README.md, part 8)"
fi
echo
echo "result: $verdict"
[ "$fail" -eq 0 ]
