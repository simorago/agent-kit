# AGENTS.md

Instructions for AI coding agents working in this repository or using SimoraGo (https://simorago.com) from code.

## What this repo is

The public agent kit for SimoraGo, a travel eSIM store at https://simorago.com:

- `skills/`: Agent Skills (`SKILL.md`) for finding, recommending and checking coverage of travel eSIM plans, comparing day passes, getting the checkout link, and install and refund questions.
- `plugin.json` and `mcp.json`: an Agent Plugin (agent-plugins.org) that bundles the skills with the SimoraGo MCP server.
- `cli/simorago.mjs`: the `simorago` command-line tool (npm package `simorago`), no dependencies, Node 18 or newer.

The plan data is not in this repo. It is served live by simorago.com.

## Using SimoraGo from code

- MCP server: `https://simorago.com/mcp` (Streamable HTTP, POST, no auth, read-only). Tools: `search_plans`, `recommend_plan`, `get_plan`, `check_coverage`, `list_destinations`, `get_policies`, `get_checkout_link`. Each declares an `outputSchema`.
- Plan API: `https://simorago.com/api/plans` (JSON, no key). OpenAPI: `https://simorago.com/openapi.json`.
- A2A agent: `https://simorago.com/a2a`.
- Docs: https://simorago.com/en/developers and https://simorago.com/developers/llms.txt

## Rules

- Never invent prices, data amounts, daily limits or coverage. Quote what the response contains, with its fetch time.
- Read `purchasable` before offering a checkout link. Payment happens only on simorago.com, by the traveller in a browser; no code or agent can complete it.
- Do not call any plan "unlimited": plans with a daily allowance slow down after it (`fairUse`).
- Keep the CLI dependency-free and its output plain text unless `--json` is passed.

## Working on this repo

- Run the CLI locally: `node cli/simorago.mjs recommend Japan --days 7`.
- Point it at another server with `SIMORAGO_MCP_URL`.
- The skills are plain markdown; keep each `description` starting with what it does, then "Use when ...".
