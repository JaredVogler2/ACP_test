# Prompt 01 — Build the application scaffold and simulation mode

## Run this instruction

Read `BUILD_CONTRACT.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/BUILD_PROGRESS.md`, and the repository instructions. Implement Stage 01. Preserve the approved environment and the decisions from Stage 00. Build a working, compact local application with a simulated agent adapter and the same interaction contract that real Kiro will use.

## Deliverables

Create the workspace packages in the shared contract, a lockfile, `.env.example`, committed configuration examples, and documented scripts. Prefer the following root commands, adapting only when the chosen supported toolchain requires it:

- `npm install` for initial development setup; `npm ci` after a lockfile exists.
- `npm run dev` for browser and backend development.
- `npm run build` for all required production outputs, including the demo MCP package when introduced.
- `npm run start` to serve the compiled UI and backend on one local origin.
- `npm run typecheck` and `npm test` for focused checks.

Use one documented local origin and a development proxy when separate development processes are needed. Do not make the user start an undocumented collection of terminals. Keep the Node backend persistent while the application is running.

## Shared application contract

Define validated messages for opening a conversation, submitting a prompt, receiving updates, responding to a permission request, requesting cancellation, closing a conversation, and receiving errors/status. Use discriminated unions and schema validation at the boundary.

Keep browser conversation IDs, turn IDs, ACP session IDs, tool-call IDs, and permission request IDs distinct. The backend owns the mapping. The browser may not choose an arbitrary ACP session ID or address another conversation.

Implement state transitions for connecting, ready, working, awaiting permission, cancel requested, cancelled, completed, failed, and disconnected. Allow one conversation and one active turn. Duplicate submissions must not start duplicate work.

Define an adapter interface with operations equivalent to `startSession`, `submitPrompt`, `onUpdate`, `respondToPermission`, `cancelTurn`, and `close`. The interface must allow the adapter to request input while a prompt is still outstanding. A permissions callback must never wait behind the very prompt it is supposed to unblock.

## Deterministic simulation

Implement repeatable scenarios for:

1. A streamed answer with visibly simulated tool activity.
2. A permission request with Allow once and Reject choices supplied by the simulated agent.
3. A pending permission followed by cancellation.
4. A delayed operation cancelled after it starts.
5. Agent process failure or connection loss.
6. Unknown optional events that do not crash the application.

Display **SIMULATION** persistently, including inside the activity view. Clearly label fake tool results. Simulation must not write the real MCP receipt log or issue a live verification badge.

Default to simulation at application startup. A Live Kiro option can be visible but unavailable until Stage 03 is complete. Do not implement a silent live-to-simulation fallback.

## Basic interface

Create a restrained, readable interface with the application title, connection/mode status, prompt composer, streamed conversation, a tool activity list, inline permission controls, and Stop/New conversation buttons. A right-side panel may collapse below the chat on small screens. Make the basic interaction usable before visual polish in Stage 04.

Implement pending permission storage and ownership checks now. Return only the selected supplied option. Stale or duplicate responses are rejected, and cancellation resolves pending approvals as cancelled. Handle process/session shutdown without leaving unresolved requests.

## Local application boundary

Implement loopback binding, the Stage 00 bootstrap, Host/Origin validation, the per-launch browser session secret, schema validation, and output escaping. Prove that the development proxy still works. Do not expose arbitrary command, workspace, executable, MCP URL, or environment-variable submission endpoints.

Only safe configuration/status goes to the browser. Actual organization values and Kiro credentials are absent from the static bundle. Add the required ignored runtime paths before any runtime data is written.

## Acceptance checks

- The app starts with one documented development command and one documented production-start command after building.
- Streaming, approval/rejection, cancellation, and errors visibly complete in simulation.
- An incorrect conversation/permission ID and a foreign Origin are rejected.
- A rejected or cancelled permission never executes its simulated action.
- Duplicate prompts are rejected or queued explicitly; they cannot accidentally run in parallel.
- Unknown update types do not break the UI, and simulated output stays clearly labeled.
- Typechecking and focused tests pass. Save a screenshot of the working simulation UI if a browser is available; otherwise record NOT RUN.

## Handoff

Update `docs/BUILD_PROGRESS.md` with the actual package versions, commands, checks, and any failures. Explain how Stage 02 will attach a real MCP server without changing the app's evidence categories.
