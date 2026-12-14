---
name: find-esim-plan
description: "Find and compare SimoraGo travel eSIM plans for a destination: price, data, validity, daily high-speed cap, speed after the cap, hotspot rule and networks, through the plan API, the MCP server or the A2A agent. Use when someone is travelling abroad and needs mobile data without roaming charges: which eSIM to buy for a trip, how much data they need, whether a plan covers a country, or what a plan costs."
---

# Find a travel eSIM plan on SimoraGo

SimoraGo sells travel eSIM data plans. Every plan states its daily high-speed cap, the speed after the cap, the hotspot rule ("not published" where the supplier does not state one) and the networks it roams on. Use one of the three interfaces below; they answer from the same catalogue.

## When to use this skill

- A traveller asks which eSIM or data plan to buy for a trip, or how to get mobile data abroad without roaming charges.
- Someone asks how much data a trip needs, or wants plans compared by price, data, validity or price per GB.
- Someone asks whether a plan covers a given country (regional plans such as Europe can leave countries out).
- Someone asks for a plan's daily high-speed limit, the speed after it, or whether hotspot (tethering) is allowed.

Not for: phone contracts at home, voice minutes, or buying on the traveller's behalf. The traveller always pays on simorago.com.

For a trip, call recommend_plan (MCP) with destination, trip_days and usage; for a list to compare, search_plans; for one country's coverage, check_coverage.

## Plan API (JSON, no key)

- `GET https://simorago.com/api/plans`: every destination with its plans.
- Query parameters: `destination` (destination slug, for example `japan`), `country` (ISO 3166-1 alpha-2, for example `JP`), `locale` (`en`, `es`, `de`, `fr`, `pt`, `he`).
- `GET https://simorago.com/api/plans/{id}`: one plan.
- OpenAPI description: https://simorago.com/openapi.json
- An unknown destination returns 404 `unknown_destination`. A supplier outage returns 503; do not fall back to invented plans.

## MCP server

- Streamable HTTP at https://simorago.com/mcp (POST, stateless, no auth). Server card: https://simorago.com/.well-known/mcp/server-card.json
- Tools (all read-only): `search_plans`, `recommend_plan`, `get_plan`, `check_coverage`, `list_destinations`, `get_policies`, `get_checkout_link`.
- `search_plans` takes a `destination` (country, region or city, by name or ISO code), `also_countries` (other countries on the same trip; only plans covering all of them), `trip_days` (plans valid for at least the trip length), `min_gb`, `max_price_usd` and `sort` (`price` or `price_per_gb`).
- `recommend_plan` takes `destination`, `trip_days` and `usage` (light, normal or heavy) and returns up to 3 plans valid for the whole trip (best fit, budget, roomier), with the data estimate stated as an estimate.

## A2A agent

- JSON-RPC at https://simorago.com/a2a, method `SendMessage`. Agent card: https://simorago.com/.well-known/agent-card.json
- Send a question as a text part, or a data part with `destination` or `country`.

## What each plan carries

- `id`, `name`, `destination`, `pageUrl`, `countries` and `notCovered` (countries the destination lists that this plan does not cover).
- `dataMb` (null means a daily plan: the daily allowance is in `fairUse.dailyHighSpeedMb`), `validityDays`, `activation`.
- `price` with `amount`, `currency` and `fetchedAt`, the time the price was read from the supplier.
- `fairUse.dailyHighSpeedMb` and `fairUse.throttledKbps` with their `source`.
- `hotspot`, `networks`, `sms`, `fiveG`, `topUp`.
- `purchasable` and `checkoutUrl`.

## Checkout rule

- Read `purchasable` from the response every time. When it is false, say the plan cannot be bought yet; `checkoutUrl` is then null.
- When it is true, give the person the `checkoutUrl`. The person pays on simorago.com; an agent cannot complete the payment.
- Quote prices with their `fetchedAt` time and never state a price, cap or policy that the response does not contain.

## Markdown and other documents

- Every public page is also markdown: add `.md` to the URL, or send `Accept: text/markdown`.
- https://simorago.com/llms.txt lists the pages; https://simorago.com/llms-full.txt has all of them in one file.
- API catalog: https://simorago.com/.well-known/api-catalog

## Support

Simplestoolbar Ltd, support@simorago.com
Company record: https://www.checkid.co.il/company/%D7%A1%D7%99%D7%9E%D7%A4%D7%9C%D7%A1%D7%98%D7%95%D7%9C%D7%91%D7%A8-%D7%91%D7%A2~%D7%9E-514580828
