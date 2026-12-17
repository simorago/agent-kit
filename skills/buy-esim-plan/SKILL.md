---
name: buy-esim-plan
description: "Give a traveller the simorago.com checkout link for a SimoraGo travel eSIM plan they chose, and say whether checkout is open. Use when someone says they want to buy, order or pay for an eSIM plan found with search_plans or recommend_plan. The traveller pays in a browser; an agent cannot pay."
---

# Hand a traveller the checkout link for a travel eSIM (simorago.com)

SimoraGo (https://simorago.com) takes payment only on its own checkout page, in the traveller's browser. No tool, API or agent can complete a purchase. This skill gets the right link and states plainly what happens next.

## When to use

- Someone picked a plan and asks to buy it, order it, or where to pay.
- Someone asks for "the link" to a plan you showed them.

## How

1. You need the plan's `id`, exactly as `search_plans`, `recommend_plan` or `get_plan` returned it (for example `esim-access:P9JS074W4-d5`). Do not build or edit ids by hand.
2. Call `get_checkout_link` on the SimoraGo MCP server (https://simorago.com/mcp, no auth) with `plan_id` and, if the traveller writes in another language, `locale` (en, es, de, fr, pt or he).
3. If `purchasable` is true, give the traveller `checkoutUrl` and the plan's name, price and validity from `plan`. If it is false, say checkout is closed right now and give `pageUrl` instead; do not offer the link as a way to pay.
4. Tell the traveller what comes after payment: an email with a link to an install page that shows the QR code, and that the phone must be eSIM-capable and carrier-unlocked. Install before the flight. Details and refunds: the esim-install-and-refunds skill.
5. Never ask the traveller for card details or try to pay on their behalf.

More: https://simorago.com/en/developers/mcp
