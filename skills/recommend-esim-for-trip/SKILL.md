---
name: recommend-esim-for-trip
description: Recommend which SimoraGo travel eSIM to buy for a trip from the destination, the trip length and how the traveller uses data. Use when someone asks "which eSIM should I get for my trip", "how much data do I need abroad" or plans a multi-country trip.
---

# Recommend a travel eSIM for a trip (simorago.com)

SimoraGo (https://simorago.com) sells travel eSIM data plans. This skill picks a plan for a specific trip.

## When to use

- Someone names a destination and trip length and asks which eSIM or how much data to buy.
- The trip covers several countries (pass the others in `also_countries`).

## How

1. Call `recommend_plan` on the SimoraGo MCP server (https://simorago.com/mcp, no auth) with `destination`, `trip_days` and `usage`:
   - `light`: maps, messages and email
   - `normal`: plus social media and browsing (default)
   - `heavy`: video, video calls or sharing data as a hotspot
2. The answer has a data estimate (an estimate, say so) and up to three plans valid for the whole trip: `best_fit`, `budget` (cheaper, below the estimate) and `roomier` (more data).
3. Lead with `best_fit`; mention `budget` only if the traveller's use is lighter than estimated.
4. Read `purchasable`. When true, give the `checkoutUrl` (or call `get_checkout_link`); the traveller pays on simorago.com in a browser. When false, say the plan cannot be bought yet.

Without MCP, the same data is in the plan API: `GET https://simorago.com/api/plans?destination=japan`, or from the CLI: `npx simorago recommend Japan --days 10 --usage heavy`.

## Rules

- Quote only prices and limits the response contains, with their fetch time.
- An agent cannot complete a payment.

More: https://simorago.com/en/developers
