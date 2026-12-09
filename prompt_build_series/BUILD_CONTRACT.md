# Shared build contract

Read this file before every stage. It is the common product and implementation contract for the prompt series. If the actual approved environment requires an adjustment, record the reason in `docs/BUILD_PROGRESS.md` and update affected documents consistently.

## 1. Product goal

Build **ACP Test**, a small browser application that starts a Kiro conversation through ACP and displays Kiro calling real MCP tools. The user must be able to submit a prompt, see incremental responses and tool activity, answer permission requests, stop a turn, and tell whether the application is using simulation or a real Kiro agent.

The proof is a complete observed route: **browser → application backend → Kiro ACP agent → demo MCP server → result → browser**.

The application is an **ACP client**. Kiro supplies the agent implementation. The demo service is an **MCP server**. Avoid reversing these roles or replacing ACP with direct model API calls.

## 2. User environment and authentication

- Live Kiro access uses **AWS GovCloud** and **Your organization** sign-in.
- The user supplies the exact organization **Start URL** and **identity-directory region** from their administrator. Do not infer either value, substitute a commercial region, or assume the directory region equals a resource region.
- The organization uses a **secure badge and/or SSO**. The user completes that step through the existing organization/browser sign-in flow.
- The official Kiro CLI owns its credentials. The application does not implement badge reading, collect badge PINs or account passwords, scrape token files, or expose authentication tokens in its UI or logs.
- The live prototype uses the existing approved CLI installation. Do not automatically upgrade it, sign the user out, alter global Kiro settings, or migrate their existing project configuration.
- Personal/social Kiro accounts and API-key authentication are outside this prototype's sign-in design. Do not offer them as substitutes for unavailable GovCloud access.
- Web-app authentication and Kiro-agent authorization are separate connections. A successful SSO login to a future hosted page does not by itself authorize Kiro or an MCP tool.

See [requirements](../docs/REQUIREMENTS_AND_SETUP.md) and [official sources](../reference/SOURCES.md).

## 3. Deliberately small first version

Required stages 00–06 provide one local application, one OS user, one active agent process, one active conversation, and one prompt turn at a time. A new conversation may replace a closed one. No database, team administration, scheduler, public hosting, vector store, custom model provider, or production work-data connector is required.

Stage 07 prepares optional web hosting on an approved server/container. A local machine is not an ACP requirement; it is the simplest initial execution environment. Shared team use is a separate hosted profile with real identity and isolation requirements.

## 4. Suggested implementation

Use TypeScript throughout, npm workspaces, a React/Vite browser UI, and a Node backend with Fastify and WebSocket support. Verify compatible stable package releases and Node engine requirements in Stage 00, then commit the lockfile. A small equivalent server library is acceptable only when documented with a concrete compatibility reason.

Target directories to create during implementation:

- `apps/web/` — browser interface.
- `apps/server/` — browser transport, session ownership, ACP adapter, diagnostics.
- `packages/contracts/` — shared application messages and validation schemas.
- `packages/demo-mcp/` — real stdio MCP service and focused direct tests.
- `config/` — committed examples and ignored local configuration.
- `docs/` — setup, architecture, build progress, verification, screenshots.
- `.runtime/` — ignored workspace, process state, receipts, and local diagnostic reports.

Use the official ACP TypeScript SDK and the official MCP SDK compatible with the selected runtime. Check their actual APIs. Do not copy obsolete SDK class names into current releases or assume that SDK package versions equal ACP protocol versions.

## 5. Modes and evidence

Default to **SIMULATION**. The user deliberately selects **LIVE KIRO** before the backend starts Kiro. Keep the selected mode visible throughout the conversation. A failed live connection remains a failed live connection; never silently answer from the simulator.

Maintain three distinct evidence categories:

1. **Simulation:** deterministic fake agent events used to build and test the UI/bridge contracts.
2. **Direct MCP verified:** a real MCP client invoked the real demo server, without Kiro.
3. **Kiro → MCP verified:** a real Kiro session produced a matching MCP invocation and server receipt.

Simulation events cannot create a live execution receipt. Model prose, a configured server, or a green process indicator alone cannot prove a tool was called.

For each real demo tool invocation, generate a `receiptId` and include a per-process `processRunId`, a server timestamp, and `dataClassification: synthetic-demo`. Record the same metadata and normalized tool arguments in a bounded JSONL log under `.runtime/`. Correlate the receipt with the real MCP result/tool event when the installed Kiro surface exposes it; otherwise report partial evidence. This is diagnostic evidence for the prototype, not cryptographic attestation.

## 6. Agent adapter and interaction contract

Both simulated and real adapters implement the same logical operations: start a session, submit a prompt, emit updates, answer permission requests, cancel a turn, and close the process/session. Build the permissions/cancellation plumbing before live Kiro is connected.

Track application conversation IDs, ACP session IDs, tool-call IDs, permission request IDs, and turn IDs separately. Route every update and reply to its owner. Reject stale, duplicate, or foreign permission decisions. Allow only one active turn. Distinguish connecting, ready, working, awaiting permission, cancel requested, cancelled, completed, failed, and disconnected.

The backend handles initialization, the required authentication state, session creation, prompt requests, asynchronous updates, permission callbacks, cancellation, errors, and process cleanup. It must keep reading ACP messages while a prompt request is outstanding.

Only advertise optional client features actually implemented. Never promise file-system callbacks, terminal callbacks, client-owned authentication, or Kiro extensions merely because a sample advertises them. Unsupported requests receive protocol errors; unknown notifications/fields are handled without crashing.

Inspect the running server's capability advertisement. Kiro harness V2/V3 and ACP protocol version are distinct. Use the common standard lifecycle where available and isolate any necessary version-specific translation. Use an explicit V3 harness only when the installed, approved CLI supports it. Do not blindly apply legacy `--agent`, `--model`, or broad trust flags to V3.

## 7. Process and local configuration

The backend launches an operator-configured Kiro executable with an argument array and `shell: false`. Workspaces, executable paths, MCP commands, URLs, and secret references come from server-side local configuration, never unrestricted browser input.

Application-owned settings include:

| Setting | Meaning |
|---|---|
| `KIRO_BIN` | Approved Kiro executable, preferably an absolute path |
| `ACP_ENGINE` | `auto`, `v2`, or `v3`; `auto` means omit an engine flag |
| `APP_ORG_START_URL` | Optional setup hint for the administrator-provided URL |
| `APP_ORG_REGION` | Optional setup hint for the identity-directory region |
| `APP_HOST` | `127.0.0.1` for the required local profile |
| `APP_PORT` | Documented local server port |

These names are this application's configuration. They are not claims that Kiro recognizes corresponding environment variables. Organization hints do not authenticate a session or prove its region. Keep actual values in ignored local configuration, and avoid sending them to the browser unnecessarily.

Use a controlled absolute workspace under `.runtime/workspace/`. If workspace configuration is necessary, seed only this dedicated workspace. Do not copy the user's home `.kiro` tree, credentials, or existing project configuration. Explain that existing global policy may still affect a session; do not claim an empty session MCP list disables all other Kiro sources.

Reserve child stdout for protocol traffic; logs go to stderr. Bound and redact diagnostics. On cancellation, request graceful cancellation; on disconnect/error/shutdown, resolve or cancel pending requests and clean up child processes without leaving tools running indefinitely.

## 8. MCP contract

Implement one real local stdio MCP server with exactly these three read-only tools for the initial demo:

- `list_demo_aircraft()` — list fictional aircraft IDs and labels.
- `get_demo_rework_summary(aircraft_id?, start_date?, end_date?)` — sum `actual_hours` for `charge_code == CC4`; return totals, counts, aircraft breakdown, and source IDs.
- `get_demo_job(job_id)` — retrieve a single fictional job and explain its fields.

Use [demo_jobs.json](../reference/demo_jobs.json) and [expected_results.json](../reference/expected_results.json). Dates are UTC calendar dates; date bounds are inclusive. Validate malformed dates, reversed intervals, and unknown IDs. Unknown IDs produce a structured error, not a fabricated empty result. Empty valid filters return zero with an empty list.

Keep the fixture outside the agent's dedicated workspace. The agent should obtain tool data through MCP; do not insert the fixture or expected answers into the live system prompt. All outputs carry the synthetic-data label and execution receipt. Receipt logging is the only runtime file write; there is no business-data write tool.

The operator may later configure additional approved MCP servers in ignored server-side configuration. Prefer session-supplied MCP definitions where supported. For other supported versions, use only the isolated workspace's configuration. Never overwrite global MCP files. Resupply client-owned server definitions on session load when required. Keep remote headers/tokens server-side; expose only safe status to the UI.

## 9. Browser application boundary

For the local profile, bind to loopback, use a same-origin application connection, check Host/Origin, and use a per-launch session secret for the browser/backend channel. Provide a concrete bootstrap that makes the secret available only to the intended local UI, without embedding it in a public bundle, logging it, or returning it through an unauthenticated cross-origin endpoint. Document the local OS-user trust assumption.

The browser can choose allowed server identifiers and submit chat/approval/cancel actions. It cannot supply shell commands, arbitrary host paths, raw credential values, or unrestricted MCP endpoint URLs. Authenticate and validate requests at the backend. SSO and multiuser controls for hosted operation belong to Stage 07.

## 10. User experience

Use a compact, responsive layout: conversation, activity panel, connection/mode badge, and a small configuration/status view. Show actual progress and tool results; avoid decorative dashboards, fake charts, or agent-generated proof badges. Render message/tool output as untrusted content. Show permission options returned by the agent and return the user's selected option without expanding its scope.

Describe ordinary states in plain language. Protocol details belong in an expandable diagnostics view. Keep real server availability, configured state, connection state, and observed tool execution distinct.

## 11. Verification and handoff

Tests must address meaningful protocol and boundary failures: permission decisions/cancellation, process death, session ownership, malformed tool arguments, numeric fixture totals, and the MCP transport. Use deterministic simulation in automated tests. Live Kiro tests are opt-in and require the user's approved sign-in; do not consume credits in ordinary CI.

Every stage updates `docs/BUILD_PROGRESS.md`. Stage 06 creates `docs/VERIFICATION.md` with PASS/FAIL/NOT RUN, commands, evidence, and limitations. Capture UI screenshots and label their mode. A coding environment without Kiro/GovCloud can complete implementation, but it must leave live evidence as NOT RUN until actually observed.

Do not claim production readiness, deployment, or completed live verification from prompt creation alone.
