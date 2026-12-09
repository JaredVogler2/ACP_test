# Prompt 05 — Prove Kiro calls MCP and support approved server configuration

## Run this instruction

Read the shared contract, all stage handoffs, the protocol reference, and the implemented real ACP and MCP packages. Connect the real demo MCP service to a live Kiro ACP session and implement evidence that distinguishes execution from simulation.

## Attach the bundled demo MCP

Resolve the built demo MCP executable and arguments on the backend. Use a separate process-run/trace context for this live exercise. Pass the server definition through `session/new` using the schema and transports supported by the actual running Kiro agent.

If that approved version requires workspace configuration instead, use only the dedicated `.runtime/workspace/.kiro/` configuration and document the reason. Never overwrite the user's global MCP configuration. If session loading is implemented, resupply client-owned MCP definitions and current workspace inputs when the protocol/agent requires it.

Keep the fixture and expected-result files outside the agent workspace and out of the live prompt. A model's ability to quote the fixture is not the success criterion.

## Operator-controlled additional servers

Add a small validated server catalog loaded from an ignored local JSON file, with a committed example. It should support:

- The bundled local stdio demo server.
- Additional approved local stdio servers defined by executable/argument arrays.
- Approved remote MCP servers only when the running Kiro agent advertises the required transport and the selected authentication arrangement is supported.

Use server identifiers in the browser. The operator edits commands, URLs, environment references, and any credentials on the backend. Never accept arbitrary executable strings, endpoint URLs, raw headers, or environment variables from the browser. Resolve secrets only on the backend and exclude them from status responses and logs.

Do not auto-discover and import every global server. If Kiro loads additional configured sources itself, show only what can be observed and do not claim this application disabled them. Unsupported remote transports/OAuth flows should produce a clear unavailable state; do not scrape tokens or invent a browser auth flow to make them work.

Keep scope small: listing, selecting an allowed definition for a new session, validating it, and showing actual evidence are sufficient. Changing server selection may require a new conversation; implement that transparently.

## Live exercise

When the user's approved organization session is available:

1. Start a new LIVE KIRO conversation with the demo MCP attached.
2. Ask Kiro to list demo aircraft using the tool.
3. Ask it to summarize CC4 actual hours for 2026-12-01 through 2026-12-07 inclusive and return the receipt/source IDs.
4. Ask it to retrieve J102-03 and explain the discovery link.
5. Capture safe ACP tool-event identifiers/results and the matching demo MCP trace entries.

Do not put expected totals or a current receipt in those prompts. Compare returned values against `reference/expected_results.json` after the tool runs.

## Evidence rules

For **Kiro → MCP verified**, require all of:

- A real, authenticated ACP session and completed prompt response.
- An observed tool invocation/result associated with that session.
- A unique live-run receipt and processRunId that match the actual MCP server trace.
- The expected synthetic result for the supplied arguments.

When a Kiro version does not expose enough metadata to correlate the receipt with its tool output, preserve the partial observations and label them **PARTIAL / NOT FULLY CORRELATED**. Do not invent a missing identifier or use final prose alone as tool-execution proof.

A real MCP call may be automatically permitted by existing approved policy. That is not a failure. Report a live permission dialog only if it actually occurred; the simulated permission test remains a separate check.

## Failure and recovery checks

Verify a wrong demo tool argument, a missing local MCP executable, a rejected/unsupported server configuration, and an MCP process failure. Surface an actionable error without falling back to fake live data. Verify that changing allowed server selection starts a fresh intended session and does not leak prior pending approvals or receipts.

Test the catalog parser and secret filtering with fixtures. Avoid unnecessary external API calls; the real local MCP service is enough to validate the core route.

## If organization access is unavailable

Complete the attachment code, configuration handling, and automated contract checks. Keep the real direct-MCP verification from Stage 02. Mark the live exercise **NOT RUN — approved Kiro organization sign-in unavailable** and include exact manual steps. Do not use personal credentials or make a self-issued receipt appear live-verified.

## Handoff

Update `docs/BUILD_PROGRESS.md` with the evidence category achieved, sanitized receipt references, exact checks, and any limitations. Document how an operator adds another approved MCP without changing browser code. Stage 06 will finalize the proof report and setup instructions.
