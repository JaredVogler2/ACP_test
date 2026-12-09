# Prompt 02 — Implement and verify a real demo MCP server

## Run this instruction

Read the shared build contract, progress, implementation plan, `reference/demo_jobs.json`, and `reference/expected_results.json`. Implement a real stdio MCP server in `packages/demo-mcp/` using the selected official MCP SDK. This is a real protocol service, independent of Kiro credentials.

## Tool contract

Implement exactly three tools initially:

| Tool | Inputs | Output |
|---|---|---|
| `list_demo_aircraft` | Empty object | Sorted fictional aircraft IDs and labels |
| `get_demo_rework_summary` | Optional `aircraft_id`, `start_date`, `end_date` | CC4 actual hours, job count, sorted aircraft breakdown, source job IDs, normalized filters |
| `get_demo_job` | Required `job_id` | One fictional job with the documented field meanings |

The summary includes only records whose `charge_code` is `CC4`. Use `actual_hours`, not planned hours. Bounds are inclusive UTC calendar dates. Omitted bounds are unbounded. Validate actual calendar dates, so `2026-02-30` cannot roll over silently. Reject reversed intervals and unknown aircraft/job IDs with structured tool errors. A valid filter with no matching records returns zeros and empty lists.

Do not infer root cause from `discovery_job_id`; its meaning is already stated in the fixture. Every result identifies the source dataset and carries `dataClassification: synthetic-demo`.

Provide machine-readable structured output where the selected SDK supports it, plus a concise textual form that a compatible agent can consume. Use explicit input/output schemas and tool descriptions. Mark the tools read-only using supported MCP annotations, but treat annotations as descriptive metadata rather than an access-control mechanism.

## Independent execution evidence

At server startup, generate a new unpredictable `processRunId`. For each real tool call, generate a unique `receiptId` and server timestamp. Include them in the tool result and append a matching bounded record to a JSONL trace under `.runtime/`. Include tool name, normalized arguments, dataset ID, result summary, execution outcome, and direct-test/live-run context supplied through a server-controlled launch setting.

Never label a receipt as Kiro-verified merely because a caller supplied a label. Stage 05 performs correlation with a real ACP session. Direct tests and live sessions must use separate trace files/process runs. The log is diagnostic evidence, not a proof against a malicious runtime.

The server's stdout is exclusively MCP protocol traffic. Send ordinary diagnostics to stderr. Do not print a startup banner to stdout. Limit log size and rotate or truncate through a documented policy. No tool may accept an arbitrary file path, command, query string, or external URL.

The fixed fixture and expectations stay outside the agent's dedicated workspace. The MCP service may load them from its own package/server-controlled location. Do not copy the answers into the UI or live prompt.

## Direct protocol test

Create a small test client using the real MCP client SDK. It must start the built service as a child process, initialize, discover the tools, invoke them, validate results and receipts, and close cleanly. Use a supported process argument array, not a shell command string.

Add `npm run verify:mcp` or a clearly documented equivalent. This command requires Node and project dependencies, but no Kiro account, badge, or GovCloud access.

Independently calculate expectations from the reference data and compare against the supplied expectation file. The important known checks are:

- All CC4 records: **17.75 hours**, **9 jobs**.
- December 1–7, 2026 inclusive: **12.25 hours**, **6 jobs**.
- DEMO-102 over that interval: **4.75 hours**, **2 jobs**.
- December 7 only: **2.25 hours**, **1 job**.
- A valid empty 2027 interval: zero hours and zero jobs.

## Acceptance checks

- A real client discovers the three tools and successfully invokes each.
- All expected-result cases, unknown IDs, invalid dates, and reversed intervals behave as specified.
- No CC3 hours enter the CC4 summary.
- Receipts are unique across calls; a restarted server has a different processRunId.
- The direct test receipt matches the trace, and simulation cannot generate that trace.
- Normal stdout contains no diagnostic noise; the process terminates cleanly after tests.
- Evidence is labeled **DIRECT MCP VERIFIED**, with no claim that Kiro has yet called it.

## Handoff

Update progress and document the exact executable/arguments needed to launch the built demo MCP. These values will be supplied by the backend to the Kiro session in Stage 05. Keep all paths portable or resolved at runtime; do not commit a machine-specific absolute path.
