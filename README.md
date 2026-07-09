# FP&A AI Tools — Modular Repo (Upload-Ready)

This package is ready to upload to GitHub Pages.

## What works immediately

- `/index.html` is the new modular launchpad shell.
- `/legacy/index.html` preserves the current monolithic launchpad.
- `/opex-review-board/` is standalone.
- Every other tool folder opens its current working implementation through `/legacy/index.html?tool=...`.

## Why this version is practical

You can switch to the new repo structure now without losing the current tools. Then migrate each folder to a true standalone app over time.
