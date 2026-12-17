# SimoraGo agent kit

Travel eSIM plans from [simorago.com](https://simorago.com) for AI agents and the command line: an MCP server, Agent Skills, an Agent Plugin and the `simorago` CLI.

[SimoraGo](https://simorago.com) sells travel eSIM data plans for using mobile data abroad without roaming charges. Every plan on simorago.com states its price in USD, data, validity, the daily high-speed limit and the speed after it, the hotspot (tethering) rule, the mobile networks and the countries it does not cover. This kit lets an agent read that catalogue live. Nothing here can buy a plan: the traveller pays on simorago.com in a browser.

## MCP server

Add the SimoraGo MCP server to any MCP client. No key, no account, read-only.

```json
{
  "mcpServers": {
    "simorago": { "type": "http", "url": "https://simorago.com/mcp" }
  }
}
```

Tools: `search_plans`, `recommend_plan`, `get_plan`, `check_coverage`, `list_destinations`, `get_policies`, `get_checkout_link`. In Claude, SimoraGo is also listed in the connectors directory, where the plan results show as cards. Full reference: [simorago.com/en/developers/mcp](https://simorago.com/en/developers/mcp).

## Agent Skills

```sh
npx skills add simorago/agent-kit
```

| Skill | Use when |
|---|---|
| [find-esim-plan](skills/find-esim-plan/SKILL.md) | Someone needs a travel eSIM and wants plans compared by price, data, validity or daily limit |
| [recommend-esim-for-trip](skills/recommend-esim-for-trip/SKILL.md) | Someone asks which eSIM to buy for a specific trip and how much data they need |
| [check-esim-coverage](skills/check-esim-coverage/SKILL.md) | Someone asks whether a plan or region covers a given country |
| [compare-esim-day-passes](skills/compare-esim-day-passes/SKILL.md) | Someone wants an unlimited or daily eSIM, or a 1 to 7 day pass compared with a fixed-data plan |
| [buy-esim-plan](skills/buy-esim-plan/SKILL.md) | Someone wants to buy a plan: get the checkout link and say whether checkout is open |
| [esim-install-and-refunds](skills/esim-install-and-refunds/SKILL.md) | Someone asks how to install the eSIM, whether their phone works, or about refunds |

The skills are also published on simorago.com: [/.well-known/agent-skills/index.json](https://simorago.com/.well-known/agent-skills/index.json).

## CLI

```sh
npx simorago recommend Japan --days 10 --usage heavy
npx simorago search Europe --days 14 --sort price_per_gb
npx simorago coverage TR --destination Europe
npx simorago plan esim-access:JC145
npx simorago destinations
```

Add `--json` for the structured result. Prices are in USD, read live from simorago.com. Run `npx simorago --help` for every option.

## Agent Plugin

`plugin.json` and `mcp.json` package the skills and the MCP server as an [Agent Plugin](https://agent-plugins.org).

## Other ways in

- Plan API (JSON, no key): [simorago.com/api/plans](https://simorago.com/api/plans), OpenAPI at [simorago.com/openapi.json](https://simorago.com/openapi.json)
- A2A agent: [simorago.com/a2a](https://simorago.com/a2a)
- llms.txt: [simorago.com/llms.txt](https://simorago.com/llms.txt), with a developer index at [simorago.com/developers/llms.txt](https://simorago.com/developers/llms.txt)
- Every simorago.com page as markdown: add `.md` to the URL

## Support

SimoraGo is run by Simplestoolbar Ltd. Questions: support@simorago.com or [simorago.com/en/contact](https://simorago.com/en/contact).

MIT licensed.
