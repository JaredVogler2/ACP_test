# Troubleshooting

Documentation checked: **December 9, 2026**. Use this with [setup](REQUIREMENTS_AND_SETUP.md), the [build contract](../prompt_build_series/BUILD_CONTRACT.md), and [primary sources](../reference/SOURCES.md).

Keep troubleshooting local. Report a concise error and stage of failure; do not commit full identity output, organization URLs, access tokens, authentication links, or raw diagnostic bundles.

## The interface works, but Kiro never runs

Check the mode indicator. **SIMULATION** intentionally runs without Kiro and must not claim a live connection. **LIVE KIRO** needs the CLI and Node backend; static browser files cannot launch a local CLI process by themselves. Confirm the generated backend startup command and address.

## Kiro executable is missing or cannot start

Use `Get-Command kiro-cli` in PowerShell or `command -v kiro-cli` on macOS/Linux. Set the application's `KIRO_BIN` to the full executable path. Launch the app under the same OS account that owns the approved CLI installation. Check local permissions and the sanitized process error.

Do not install an unapproved alternative or run an automatic upgrade. Kiro notes that editors may not inherit the shell's executable search path; see [ACP setup](https://kiro.dev/docs/cli/acp/).

## Authentication is required, expired, or points to another account

Run `kiro-cli whoami` locally. If needed, run `kiro-cli login`, choose **Your organization**, and use the approved Start URL and directory region. Complete badge/SSO authentication in the organization's identity-provider/browser flow, then reconnect ACP. Never enter badge PINs or account passwords into ACP Test, read badge contents, or copy authentication tokens.

The app must not fall back to social sign-in, personal/model API keys, or another region. Do not automatically run logout: it affects other workspaces. If your organization disables device flow, use its supported browser login. External identity providers do not all support the same device-flow path. See [authentication](https://kiro.dev/docs/getting-started/authentication/).

## Hosted web SSO succeeds but Kiro cannot act

Web-app login and Kiro authorization are separate. Badge/SSO success does not imply delegation or unattended Kiro access. Identify which connection expired and follow its supported reauthentication flow; never transfer laptop credentials. See [hosted preparation](../prompt_build_series/07_web_deployment_preparation.md).

## The app cannot verify the GovCloud profile

An organization URL hint or successful sign-in is not sufficient verification. Check the profile information exposed by the approved CLI and compare it with the administrator-provided setup. If the installed version omits the metadata needed by the app, show **Verification incomplete** and explain the required local check. Never manufacture a verified badge or guess a region from a URL or email address.

## An ACP flag or optional feature is unsupported

Record `kiro-cli --version` and the sanitized error. `ACP_ENGINE` is an application setting; `auto` launches the approved CLI's own default. Do not feed V3-only flags to an older CLI or combine legacy V2 agent/model flags with explicit V3 selection. Unsupported optional controls should be hidden or disabled with a reason.

V2 and V3 can both report ACP protocol version 1. Use actual supported capabilities and the appropriate adapter. See [V3 migration](https://kiro.dev/docs/cli/v3/acp-migration/).

## The connection starts but hangs

Confirm that protocol stdout contains only correctly framed JSON-RPC messages and that stderr is handled separately. Register update and permission handlers before opening the session. Every incoming request needs a response or a protocol error. A permission request must not disappear into a log while the agent waits.

Check the adapter's turn-completion rule; a V3 client must not wait forever for a legacy-only completion event. Test cancellation and process cleanup with the deterministic simulation before retrying live mode.

## The MCP tools are missing or fail

Verify the compiled demonstration server path, Node executable, and session/workspace configuration. MCP may be restricted by organization policy. Surface that policy result without disabling it. A trusted/untrusted workspace decision can affect loading; do not silently change trust or global configuration to make a tool appear.

Keep tools limited to the bundled synthetic data. If the client supplies MCP definitions at session creation, its V3 restore path must supply them again; see [session inputs](https://kiro.dev/docs/cli/v3/acp-migration/#3-create-discover-and-load-sessions).

## A result or screenshot looks successful without evidence

Label simulated events and fixture data visibly. Live acceptance requires observed session and tool events. If the CLI, organization policy, authentication, or network is unavailable, record the limitation and complete simulation-based checks without claiming a verified live GovCloud run.
