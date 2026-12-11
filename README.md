# Restart Required to Update: The Honest One-Line Popup

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Entry for the [make.fun bounty "Restart Required to Update: The Honest One-Line Popup"](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7) — a single brutally honest popup line for the moment an update restart lands while you have 40 unsaved tabs open.

## The line

> Update ready. Restart now — your 40 unsaved tabs and the job application you were one click from submitting will not survive. You have 10 seconds to grieve.

156 characters, one line.

## How it works

`main.ts` (Node, stdlib only) writes the line to `/output/entry.txt` and
verifies it with a round-trip read-back plus a 1–199 character gate check.

```sh
node main.ts
```
