#!/usr/bin/env node
/**
 * simorago: travel eSIM plans from https://simorago.com on the command line.
 *
 * Reads the public, read-only SimoraGo MCP server (https://simorago.com/mcp):
 * no key, no account. Prices are in USD, read live from the catalogue.
 * Buying happens only on simorago.com, in a browser.
 */
const VERSION = "0.1.0";
const ENDPOINT = process.env.SIMORAGO_MCP_URL || "https://simorago.com/mcp";

const HELP = `simorago ${VERSION}: travel eSIM plans from https://simorago.com

Usage:
  simorago search <destination> [--days N] [--min-gb N] [--max-price USD] [--sort price|price_per_gb] [--also XX,YY]
  simorago recommend <destination> --days N [--usage light|normal|heavy] [--also XX,YY]
  simorago plan <plan-id>
  simorago coverage <country> [--destination NAME]
  simorago destinations
  simorago policies
  simorago checkout <plan-id>

Options:
  --json         print the structured result as JSON
  --locale XX    en, es, de, fr, pt or he (default en)
  -h, --help     this help
  -v, --version  version

Examples:
  simorago recommend Japan --days 10 --usage heavy
  simorago search Europe --days 14 --sort price_per_gb
  simorago coverage TR --destination Europe

Data: https://simorago.com (plans, prices and coverage). Docs: https://simorago.com/en/developers
You pay on https://simorago.com in a browser; this tool never buys anything.`;

function parse(argv) {
  const pos = [];
  const opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json") opt.json = true;
    else if (a === "-h" || a === "--help") opt.help = true;
    else if (a === "-v" || a === "--version") opt.version = true;
    else if (a.startsWith("--")) {
      const [k, inline] = a.slice(2).split("=", 2);
      opt[k] = inline ?? argv[++i];
    } else pos.push(a);
  }
  return { pos, opt };
}

const num = (v, name) => {
  if (v === undefined) return undefined;
  const n = Number(v);
  if (!Number.isFinite(n)) fail(`--${name} must be a number`);
  return n;
};
const list = (v) => (v ? String(v).split(",").map((s) => s.trim()).filter(Boolean) : undefined);
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

function fail(msg) {
  process.stderr.write(`simorago: ${msg}\nRun simorago --help.\n`);
  process.exit(2);
}

async function call(name, args) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "mcp-protocol-version": "2025-11-25",
      "user-agent": `simorago-cli/${VERSION}`,
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  const body = await res.text();
  // The server answers as JSON or as one server-sent event.
  const json = body.trimStart().startsWith("{") ? body : body.split("\n").filter((l) => l.startsWith("data:")).map((l) => l.slice(5)).join("");
  let msg;
  try {
    msg = JSON.parse(json);
  } catch {
    throw new Error(`unexpected answer from ${ENDPOINT} (HTTP ${res.status})`);
  }
  if (msg.error) throw new Error(msg.error.message);
  return msg.result;
}

const COMMANDS = {
  search: ({ pos, opt }) => ["search_plans", { destination: pos[0] ?? fail("search needs a destination, e.g. simorago search Japan"), trip_days: num(opt.days, "days"), min_gb: num(opt["min-gb"], "min-gb"), max_price_usd: num(opt["max-price"], "max-price"), sort: opt.sort, also_countries: list(opt.also) }],
  recommend: ({ pos, opt }) => ["recommend_plan", { destination: pos[0] ?? fail("recommend needs a destination"), trip_days: num(opt.days, "days") ?? fail("recommend needs --days"), usage: opt.usage, also_countries: list(opt.also) }],
  plan: ({ pos }) => ["get_plan", { plan_id: pos[0] ?? fail("plan needs a plan id (from search)") }],
  coverage: ({ pos, opt }) => ["check_coverage", { country: pos[0] ?? fail("coverage needs a country, e.g. FR or France"), destination: opt.destination }],
  destinations: () => ["list_destinations", {}],
  policies: () => ["get_policies", {}],
  checkout: ({ pos }) => ["get_checkout_link", { plan_id: pos[0] ?? fail("checkout needs a plan id") }],
};

async function main() {
  const { pos, opt } = parse(process.argv.slice(2));
  if (opt.version) return console.log(VERSION);
  const cmd = pos.shift();
  if (opt.help || !cmd) return console.log(HELP);
  const make = COMMANDS[cmd];
  if (!make) fail(`unknown command "${cmd}"`);
  const [tool, args] = make({ pos, opt });
  const result = await call(tool, clean({ ...args, locale: opt.locale }));
  if (opt.json) console.log(JSON.stringify(result.structuredContent ?? result, null, 2));
  else console.log((result.content ?? []).filter((c) => c.type === "text").map((c) => c.text).join("\n"));
  if (result.isError) process.exitCode = 1;
}

main().catch((e) => {
  process.stderr.write(`simorago: ${e.message}\n`);
  process.exit(1);
});
