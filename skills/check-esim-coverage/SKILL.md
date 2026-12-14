---
name: check-esim-coverage
description: Check whether SimoraGo travel eSIM plans cover a country, plan by plan, including regional plans such as Europe that leave some countries out. Use when someone asks "does the Europe eSIM work in Turkey" or "is there an eSIM for Peru".
---

# Check travel eSIM coverage for a country (simorago.com)

Regional eSIM plans often skip countries, so a region's country list is not every plan's coverage. SimoraGo (https://simorago.com) publishes coverage per plan.

## When to use

- Someone asks whether a plan or a region covers a given country.
- Someone asks whether any eSIM covers a country at all.

## How

1. Call `check_coverage` on the SimoraGo MCP server (https://simorago.com/mcp, no auth) with `country` (name or ISO code, e.g. `TR`) and, optionally, `destination` (e.g. `Europe`).
2. The answer has a one-line `summary` (for example "covered by 2 of 8 Europe plans") and, per destination, each plan with `covered` true or false.
3. Without `destination`, it lists every destination that includes the country: the country's own page first, then regional plans.
4. For prices and the plan itself, follow up with `get_plan` or `search_plans`.

CLI: `npx simorago coverage TR --destination Europe`.

More: https://simorago.com/en/developers
