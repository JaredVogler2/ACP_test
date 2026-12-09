# Prompt 03 — Connect the real Kiro ACP agent

## Run this instruction

Read the shared contract, implementation plan, progress, requirements guide, and protocol reference. Implement the real Kiro adapter behind the interface established in Stage 01. Preserve simulation as a separate explicit mode. Do not replace ACP with direct LLM API calls.

## Preflight and organization sign-in

Read `KIRO_BIN` and the application-owned `ACP_ENGINE` from server-side local configuration. Confirm that the executable exists and the chosen launch arguments are supported by the installed, approved CLI. Resolve the workspace to the app's dedicated absolute `.runtime/workspace/` directory.

Use the organization's existing Kiro login. If sign-in is missing or expired, present clear instructions to run the official CLI login, choose **Your organization**, enter the exact administrator-provided Start URL and identity-directory region, and complete the organization's secure badge/SSO page. The application itself does not handle the badge, PIN, password, or copied tokens. Do not automatically sign the user out, change their profile, or open a personal-login fallback.

Check startup side effects noted in Stage 00. Do not rewrite global settings or existing agent configurations to make a sample work. Record unsupported/missing prerequisites without claiming successful authentication.

## Process launch

Launch Kiro with Node child-process facilities using an executable and argument array with `shell: false`. The basic command is `kiro-cli acp`. When the detected approved environment supports the explicitly selected V3 path, the arguments may include `--agent-engine=v3`. The app value `auto` means omit that flag.

Keep credentials managed by CLI login. Do not enable client-owned token authentication or implement `_kiro/auth/getAccessToken` in this MVP. Do not advertise terminal-authentication capabilities unless an actual supported interactive terminal implementation exists.

Capture stderr with limits and redaction; stdout stays reserved for ACP messages. Treat process exit, startup timeout, malformed protocol data, and authentication-required responses as distinct failures. A failed LIVE KIRO connection must remain visibly failed until the user reconnects or explicitly switches modes.

## Required protocol lifecycle

Use the official SDK API matching the lockfile and tested version. Register incoming update and permission handlers before creating the session. Then:

1. Exchange `initialize` and inspect the negotiated protocol version, agent capabilities, authentication methods, and supported optional extensions.
2. Advertise only the client functions actually implemented. Omit filesystem, terminal, and custom authentication capabilities if they are not present.
3. Once authentication is satisfied, create a session with `session/new`, the controlled `cwd`, and the intended session MCP list. Stage 05 will configure the bundled demo server; an empty list here is not a claim that all global Kiro MCP sources are disabled.
4. Store the returned ACP session ID in the backend-owned conversation record.
5. Send text prompts through `session/prompt` using the supported content-block schema.
6. Keep processing `session/update` events, tool-call updates, and permission requests while the prompt is pending.
7. Complete the turn based on the matching prompt response/error, not guessed textual markers or a tool's completion.
8. Send `session/cancel` for the user's Stop action; resolve pending permission requests as cancelled when appropriate.
9. On close/shutdown, perform bounded graceful cleanup, then terminate only the owned child process tree if necessary.

Do not mix V2 extension methods with V3. Kiro V2 and V3 can both negotiate ACP protocol 1. Select optional model/mode settings only from advertised values. Return an explicit protocol error for unsupported agent requests rather than leaving Kiro waiting. Unknown optional update types must not crash the client.

## Permission behavior

Use the agent-supplied permission options and original request ID. Display those choices in the existing UI and resolve the exact pending request when the user decides. Reject stale/foreign decisions. Approval of one operation cannot become global tool consent.

Implement the ordinary Allow once/Reject flow first. If the running agent supplies persistent options with version-specific metadata, either implement the documented response exactly or present a clear unsupported-choice state; never translate a persistent option into a broader improvised permission.

## Verification

Use a deterministic protocol test double to exercise fragmented stdio, out-of-order request/response correlation, unknown notifications, a permission request during a pending prompt, cancellation, and child-process failure. These tests prove the bridge behavior, not live Kiro connectivity.

If the approved CLI and organization login are available, run a small real session asking for a brief confirmation sentence. Record the actual executable/version, selected harness or default/unknown status, negotiated protocol, session creation success, response, and cleanup outcome. Redact identity details.

If real organization access is unavailable, finish the implementation and protocol tests. Mark the live smoke check **NOT RUN** with exact user steps. Never use a personal account to obtain a pass.

## Acceptance and handoff

The live adapter can process callbacks while prompting, cancels cleanly, reports authentication errors honestly, and preserves the same UI contract as simulation. Typecheck and focused protocol checks pass. Update progress with actual live evidence or NOT RUN. Stage 04 improves the interface; Stage 05 proves the real MCP route.
