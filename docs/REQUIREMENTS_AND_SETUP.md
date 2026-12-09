# Requirements and setup

Documentation checked: **December 9, 2026**.

This is a build-prompt package. Run the prompts before expecting a working application. Follow the [build contract](../prompt_build_series/BUILD_CONTRACT.md) and [primary sources](../reference/SOURCES.md).

## What you will build

A React/Vite/TypeScript browser interface, a Node/TypeScript backend, and a small MCP server containing synthetic job data. The backend starts Kiro CLI over ACP; Kiro calls the demonstration MCP tools.

The first version serves **one OS user and one live ACP session at a time**, on loopback only. MCP tools read synthetic data and write bounded execution receipts, with no business-data mutations or company database connections. Kiro has its own built-in capabilities; read-only demonstration tools do not make the entire agent read-only.

Default to visibly labeled **SIMULATION** with deterministic events. Reading these documents requires no installation. Built simulation needs application dependencies but **no Kiro installation or account**. **LIVE KIRO** must never silently substitute simulation after failure.

## Required before live mode

| Requirement | What to obtain or verify |
|---|---|
| Kiro CLI | The version approved for your workstation, including its absolute executable path. An IDE installation alone is insufficient evidence that the CLI is available. |
| Organization access | Your assigned Kiro subscription and **Your organization** sign-in using the existing secure badge and/or SSO flow. |
| Organization Start URL | The exact value supplied by your administrator. Do not invent or rewrite it. |
| Identity-directory region | The exact region supplied for your organization's login. This can differ from the Kiro profile region. |
| Application runtime | Approved Node LTS satisfying pinned dependency engine requirements; record and verify the version. |
| Workspace | A writable local demonstration directory and permission to start local child processes. |
| Connectivity | The organization's permitted connectivity to Kiro and package sources, including approved proxy or certificate configuration where needed. |

Kiro lists macOS, native Windows 11/PowerShell, and Linux CLI support. Use the approved installation and environment; never install or upgrade Kiro automatically. See [installation](https://kiro.dev/docs/getting-started/installation/).

## Sign in through the official CLI

Run these commands in your own terminal, under the same OS account that will run the backend:

```text
kiro-cli --version
kiro-cli login
kiro-cli whoami
```

Choose **Your organization** and supply the administrator-provided **Start URL and identity-directory region**. Complete secure-badge and/or SSO prompts through the existing organization identity-provider/browser flow. Keep identity/profile output local.

Kiro documents IAM Identity Center and external identity providers for GovCloud. The project follows the user's existing URL-and-region organization workflow; it does not offer personal/social sign-in or API-key entry. The same CLI installer serves commercial and GovCloud configurations, so merely installing Kiro does not prove which profile is active. See [Kiro authentication](https://kiro.dev/docs/getting-started/authentication/) and [supported regions](https://kiro.dev/docs/enterprise/supported-regions/).

Use the interactive organization flow for this prototype. If a hosted environment later needs a different supported login invocation, check the installed version and [CLI login reference](https://kiro.dev/docs/reference/cli-commands/#kiro-cli-login). Device flow depends on identity-provider support and organization policy.

**The CLI owns credentials.** The application must not read badges, collect badge PINs/passwords, copy or scrape tokens/credential stores, accept API keys, or change identity after authentication failure. It must not run logout automatically; logout affects other workspaces. Handle expiry explicitly: explain the required official badge/SSO reauthentication and reconnect afterward.

## Local application configuration

The build series must provide an ignored local configuration file and a committed example containing placeholders only. These names are **application settings**, not Kiro environment-variable names:

| Setting | Meaning |
|---|---|
| `KIRO_BIN` | Absolute path to the approved Kiro executable. |
| `ACP_ENGINE` | `auto`, `v2`, or `v3`; default `auto` preserves the installed CLI's default. |
| `APP_ORG_START_URL` | Optional local organization hint used for setup/status checks. |
| `APP_ORG_REGION` | Optional local hint for the identity-directory region. |

Obtain the executable path with `Get-Command kiro-cli` in PowerShell or `command -v kiro-cli` on macOS/Linux. Do not paste actual organizational values into the committed example. Organization hints do not authenticate Kiro or reroute inference and should not be exposed to the browser without a specific display need.

The backend starts the executable with an argument array and `shell: false`. In `auto`, its base arguments are `["acp"]`. Explicit engine modes may add `--agent-engine=v2` or `--agent-engine=v3` only after confirming support in the installed version. The browser cannot supply arbitrary executable paths, command strings, or launch arguments.

## Version and capability handling

[Prompt 00](../prompt_build_series/00_environment_and_plan.md) inspects the approved CLI and pinned SDK. V2 and V3 can both negotiate ACP protocol version 1; that number does not identify the Kiro generation. Enable only supported, advertised optional capabilities.

V3 handles model/mode selection differently from legacy V2 launch flags. Keep separate adapter behavior where necessary. The official V3 guide describes CLI-owned authentication as the default; this prototype does not enable client-owned token handling. See [ACP setup](https://kiro.dev/docs/cli/acp/) and [V3 ACP migration](https://kiro.dev/docs/cli/v3/acp-migration/).

Do not update Kiro, change global defaults, or migrate existing configuration as a setup shortcut. Some V3 releases automatically upgrade eligible V2 agent configurations when ACP starts; identify that behavior before launching against existing managed configurations and follow the organization's approved arrangement.

## Build and first demonstration

1. Run the prompts in order from [environment discovery](../prompt_build_series/00_environment_and_plan.md). Maintain the contract and record unsupported capabilities.
2. Use the generated README's verified dependency and startup commands. The final build prompt must verify these against the actual lockfile and package scripts.
3. Open the loopback application in **SIMULATION** and inspect streamed text, tool activity, cancellation, and permission UI.
4. Check live readiness: executable, CLI authentication, approved profile, workspace, and MCP policy. Show unknown status honestly; a successful login alone is not proof of the intended GovCloud profile.
5. Start live mode and ask a synthetic-data question. Verify a real ACP session, an observed MCP call, and a response traceable to the fixture data.

## Optional web deployment preparation

The application can be hosted: browsers connect to a hosted backend running Kiro CLI, so users do not each need a local CLI installation. [Prompt 07](../prompt_build_series/07_web_deployment_preparation.md) prepares a reviewable hosted profile and container plan after local stages 00–06. It does not deploy anything.

The host needs persistent processes, workspace storage, application authentication, TLS, approved connectivity, and supported Kiro identity renewal. Complete organization sign-in on that host using a documented flow. Device flow may be disabled or unsupported by the identity provider. Never copy laptop credentials. See [remote CLI authentication](https://kiro.dev/docs/getting-started/authentication/#remote-machine-authentication-cli).

**Web-app badge/SSO and Kiro authorization are separate.** Signing in to the hosted page does not automatically delegate a Kiro identity or prove unattended access. Define expiry handling and supported reauthentication for each connection; keep badge/PIN entry in the organization's existing identity-provider flow.

A single-user hosted prototype retains one identity and session. A shared application additionally needs per-user authorization, separate credentials/workspaces/sessions, concurrency controls, audit retention, and an agreed subscription model; one person's login is not the planned team architecture.
