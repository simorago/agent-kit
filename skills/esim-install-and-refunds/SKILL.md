---
name: esim-install-and-refunds
description: "Answer questions about a SimoraGo travel eSIM after or before purchase: how to install and activate it, whether a phone will work with it, and the refund and cancellation rules, from the store's own published policies. Use when someone asks how to install an eSIM, whether their phone supports it, or whether they can get a refund."
---

# Install, phone compatibility and refunds for a travel eSIM (simorago.com)

SimoraGo (https://simorago.com) publishes its install steps, phone requirements and refund rules. Answer from those, in the store's own words, rather than from general eSIM advice: the rules differ between stores.

## When to use

- How to install or activate the eSIM, and when to do it.
- Whether a phone will work (eSIM support, carrier lock).
- Refunds, cancellation, a payment that is under review.

## How

1. Call `get_policies` on the SimoraGo MCP server (https://simorago.com/mcp, no auth), with `locale` (en, es, de, fr, pt or he) to get the text in the traveller's language.
2. Answer from the matching field: `activation` (install), `support` (phone requirements), `refund`, `payment`. Quote the conditions as written, including amounts and time limits; do not round them or add exceptions.
3. If `pendingSignoff` is true, say the policy text may still change and point to the store's own page.
4. For anything the policies do not cover, such as a specific order, send the traveller to support@simorago.com with their order number. Do not promise a refund or a fix yourself.

More: https://simorago.com/en/developers
