---
name: orient-ledger
description: "Read before any change, test, workflow or plan in ../diya-ledger (the DIYA Ledger product site at ledger.diyaccounting.co.uk, S3 and CloudFront in the ledger AWS account): which of that repository's docs and skills to follow in place of this repository's CLAUDE.md."
---
<!-- SPDX-License-Identifier: LicenseRef-PolyForm-Internal-Use-1.0.0 -->
<!-- Copyright (C) 2006-2026 DIY Accounting Limited -->

# orient-ledger — work in the ledger repository by its own rules

`../diya-ledger` is the DIYA Ledger product site: a static site on S3 and CloudFront in its own AWS account `ledger` (SSO profile `diya-ledger`). The scaffold task LDG1 builds the site code.

The rules of that repository win over the rules of the repository you started in, wherever they differ.

## Read first, in order

1. `../diya-ledger/CLAUDE.md`, section "Repository".
2. `../diya-repositoryminus1/plans/strategy/PLAN_PRODUCT_DIYA_LEDGER.md`, the plan and the design of record.
3. `../diya-ledger/.claude/skills/plain-prose/SKILL.md` before human-facing text.

## Facts that trip a session from another repository

- This repository's board and plans live in `../diya-repositoryminus1/NEXT.md` and its `PLAN_*.md` files.
- The repository has no scripts, test router or workflows until LDG1 lands. Its copied skills note which steps wait for that.
- DNS records for the site are in `../diya-root`.
- Ask before any AWS write: the account is `ledger`, SSO profile `diya-ledger`.
