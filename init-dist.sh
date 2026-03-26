#!/usr/bin/env bash

set -e

git branch deleteme
git worktree dist deleteme
(cd dist && git switch --orphan gh-pages)
git branch -D deleteme