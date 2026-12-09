# Prompt 04 — Finish the chat, activity, and approval experience

## Run this instruction

Read the shared contract, progress, and the implemented browser/server message contract. Complete the interface for a person testing Kiro ACP and MCP without needing to understand wire messages. Preserve existing protocol behavior and ownership checks.

## User experience

Use one main screen with a clear hierarchy:

- Header: **ACP Test**, persistent **SIMULATION** or **LIVE KIRO**, and observed connection state.
- Conversation: user messages, incremental agent responses, and concise error/recovery messages.
- Composer: multiline prompt, Send, and Stop while work is active.
- Activity: actual tool calls, their statuses, and expandable results.
- Connection/settings panel: safe runtime diagnostics and operator-configured server names.

Keep the design calm and usable. Use accessible contrast, keyboard navigation, visible focus, proper labels, and a responsive layout. Make badges understandable with text as well as color. Long tool results and code blocks must wrap or scroll inside their own container. Do not add dashboards, animations unrelated to task state, or fabricated metrics.

## Interaction details

Send should be unavailable while another turn is active. Stop first becomes **Cancel requested**; only an observed final state becomes **Cancelled**. Distinguish a completed turn from an unexpectedly stopped process.

Show permission requests near the tool that needs a decision. Display the agent-supplied choices, describe the operation from the available tool details, and preserve its scope. Disable a decision after submission. If the request expires, the session closes, or the turn is cancelled, clearly show that the request is no longer actionable.

Render text, Markdown, code, and tool results as untrusted output. Do not execute embedded HTML or agent-supplied script. Opening a link must not execute a tool or change a permission setting.

On an authentication-required response, explain that the user must complete Kiro's organization badge/SSO flow and reconnect. Do not add in-app credential fields. If the active profile/region cannot be verified from supported diagnostics, display **Not verified** instead of an assumed GovCloud badge.

## Tool and evidence presentation

Keep these states separate:

| State | Meaning |
|---|---|
| Configured | An operator supplied a server definition |
| Connected/available | An observed supported status says it is ready |
| Tool called | A real agent tool event was observed |
| Direct MCP verified | The standalone MCP check succeeded |
| Kiro → MCP verified | Stage 05 correlated a real Kiro tool result and real receipt |

When the installed Kiro version does not expose a connection-status extension, say so and show the available evidence. Do not fabricate all-green server status from a configuration list.

Display synthetic-data labels on demo results. Simulation tool cards must say **Simulated**. The direct MCP check must not make the Live Kiro badge green.

## Useful starter prompts

Add a few prompts that ask for data without embedding the answer:

- “Use the demo MCP tools to list the available demo aircraft.”
- “Use the demo MCP tools to summarize CC4 actual hours by aircraft from 2026-12-01 through 2026-12-07 inclusive. Include the source job IDs and the tool receipt.”
- “Use the demo MCP tool to retrieve job J102-03 and explain what its discovery link means.”

The app should show whether selecting a starter is going to simulation or live Kiro. Do not hard-code result text for these prompts in live mode.

## Diagnostics

An expandable diagnostics view may show safe CLI/version/protocol details, harness selection, runtime/workspace labels, supported capabilities, server IDs, process state, and sanitized error summaries. Avoid displaying raw environment variables, Start URLs, access tokens, full account output, or credential-bearing MCP headers.

A copy-diagnostics action should produce a deliberately filtered report. It must not copy the whole server environment or raw stderr by default.

## Acceptance checks

Manually exercise normal streaming, a long result, an approval, rejection, cancellation while awaiting approval, missing CLI, expired-auth state, and process failure. Use deterministic simulation or protocol doubles where real access is unavailable, and identify that mode in evidence.

Inspect a desktop and narrow/mobile viewport. Verify keyboard operation and that the activity panel does not hide the composer. Capture real screenshots under `docs/screenshots/` with descriptive filenames and a short index identifying mode and date. If browser capture is unavailable, record NOT RUN rather than creating a fabricated screenshot.

Update progress with what actually worked and the remaining live MCP verification work.
