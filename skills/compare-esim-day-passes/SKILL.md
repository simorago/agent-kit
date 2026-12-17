---
name: compare-esim-day-passes
description: "Compare SimoraGo travel eSIM day passes (a fixed amount of high-speed data each day, then a slower speed) sold as 1 to 7 day packages, against fixed-data plans for a short trip. Use when someone asks for an unlimited or daily eSIM, a 1 to 7 day eSIM, or whether a daily plan or a fixed GB plan is cheaper for a short trip."
---

# Compare travel eSIM day passes for a short trip (simorago.com)

SimoraGo (https://simorago.com) sells day passes for many destinations: a set amount of high-speed data each day (for example 500 MB, 1 GB or 2 GB a day), then a slower speed until the next day. Each pass is a fixed package of 1, 2, 3, 4, 5, 6 or 7 days, not a number of days the traveller types in.

## When to use

- Someone asks for an "unlimited" or "daily" travel eSIM.
- Someone has a trip of 1 to 7 days and wants to know whether a day pass or a fixed-data plan (for example 3 GB for 15 days) is the better buy.
- Someone asks how slow the data gets after the daily allowance.

## How

1. Call `search_plans` on the SimoraGo MCP server (https://simorago.com/mcp, no auth) with `destination` and `trip_days` set to the trip length. With `trip_days` from 1 to 7, the result holds the day pass of exactly that length for each daily size, next to the fixed-data plans that last the trip.
2. A day pass has `dataMb: null`. Its daily allowance is `fairUse.dailyHighSpeedMb` and the speed after it is `fairUse.throttledKbps`. Quote both: "1 GB a day at full speed, then 1 Mbps".
3. To compare, multiply the daily allowance by the trip days and set it against the fixed plans' `dataMb` and price. A fixed plan is often cheaper for light use; a day pass suits steady daily use, because the allowance comes back each day.
4. Without `trip_days`, `search_plans` lists only the 1-day pass of each size. For a trip longer than 7 days, day passes are not offered; use the fixed-data plans in the same result.
5. Multi-day packages cannot be topped up. To buy one, call `get_checkout_link` with its `id` (see the buy-esim-plan skill).

CLI: `npx simorago search Japan --days 5`.

More: https://simorago.com/en/developers/mcp
