# Application architecture

This repository defines a local, single-user proof of concept: a browser operates the approved installed Kiro agent through ACP, and Kiro reads synthetic aircraft data through a real MCP server. Follow the [build contract](../prompt_build_series/BUILD_CONTRACT.md) when details differ from explanatory examples here.

## Components and boundaries

```mermaid
flowchart TD
    UI["React browser interface"] <-->|"Local HTTP and WebSocket"| B["Node and Fastify backend"]
    B <-->|"ACP over stdio"| K["Approved Kiro CLI"]
    K <-->|"MCP over stdio"| M["Demo MCP server"]
    M -->|"Reads"| F["Synthetic fixture"]
    M -->|"Records execution"| T["Ignored runtime trace"]
    B -->|"Checks receipts"| T
    K -->|"Uses existing sign-in"| A["CLI-managed organization identity"]
```

The React/Vite TypeScript interface owns presentation. The Node TypeScript backend owns process launch, ACP messages, session state, permissions, cancellation, and evidence checks. Fastify serves the application API and WebSocket connection. During development, use a same-origin development proxy rather than broadly enabling CORS.

Kiro's documented ACP integration launches `kiro-cli acp` and exchanges JSON-RPC messages through standard input and output. Kiro can use MCP tools while processing an ACP request. See [Kiro ACP](https://kiro.dev/docs/acp/) and [CLI commands](https://kiro.dev/docs/reference/cli-commands/).

The MVP permits **one active conversation and one turn at a time**, with one active live ACP agent process for one operating-system user. Additional browser tabs must not take ownership of another tab's session or permission requests. Switching between simulation and live mode closes the previous session cleanly.

## Two execution modes

**Simulation** uses a deterministic adapter to demonstrate streaming, tool cards, approvals, cancellation, and failures. Every simulated event, receipt, and result remains visibly labeled. Simulation requires no Kiro login and cannot establish live integration success.

**Live Kiro** starts the approved executable with `shell: false`. Arguments come from validated backend configuration. The browser cannot supply executable paths, shell commands, arbitrary workspace paths, or MCP URLs. The backend handles callbacks and errors before enabling this mode.

Use the controlled absolute workspace `.runtime/workspace`, seeded with only this project's intended configuration. Runtime workspaces, traces, transcripts, and local settings are ignored by Git. The demo provides no real-code editing workflow. This limitation does not imply that Kiro's built-in tools disappear; configure and inspect the actual installed agent's permissions.

## Organization authentication and compatibility

The user starts the supported organization sign-in through the installed Kiro CLI using the organization's exact Start URL and identity-directory region. The region must not be inferred from a resource region. The user completes secure badge and/or SSO authentication through the existing organization/browser page. The application delegates authentication to the CLI; it does not read badges, collect PINs or passwords, read token stores, copy credentials, or implement a replacement login flow.

Record the installed CLI version, operating system, selected harness, negotiated ACP protocol version, and SDK version separately. Default the application's harness setting to `auto`, which omits an explicit CLI harness flag; do not assume the CLI accepts an `auto` value. Use explicit harness or workspace-trust flags only when the approved installed version supports them. Do not force an upgrade, migrate configurations automatically, or combine extension catalogs from different Kiro harnesses.

Kiro's `initialize` response is authoritative for optional capabilities. Organization deployment and identity restrictions still apply; the presence of ACP does not establish entitlement to share an account or provide a multi-user service. See [Kiro's capability guidance](https://kiro.dev/docs/acp/) and [CLI authentication options](https://kiro.dev/docs/reference/cli-commands/).

## MCP tools and execution evidence

The demo server reads `reference/demo_jobs.json`, which stays outside the agent's dedicated workspace, and exposes exactly three read-only tools:

| Tool | Purpose |
|---|---|
| `list_demo_aircraft` | List the synthetic aircraft available in the fixture. |
| `get_demo_rework_summary` | Calculate a rework summary from the synthetic fixture. |
| `get_demo_job` | Retrieve one synthetic job by its validated identifier. |

Follow the build contract for exact schemas and calculations. Do not put fixtures or expected answers in the live prompt or copy them into the agent workspace. No tool writes business data, executes SQL, invokes a shell, or accepts an arbitrary file path. Trace writes are diagnostic bookkeeping, not a user-facing write tool.

Each server process generates a fresh `processRunId`. Every actual tool invocation generates a unique `receiptId`, records it with the timestamp, normalized arguments, and `dataClassification: synthetic-demo` in a bounded ignored JSONL trace, and returns the receipt metadata in its result. The backend correlates the current process, selected tool, trace, and returned receipt. If Kiro does not expose a correlatable tool result/event, report partial evidence. A model's statement that it called a tool is insufficient evidence.

Keep **Direct MCP verified** separate from **Kiro → MCP verified**. A direct test proves the fixture server works; it does not prove the browser-to-Kiro route. These local receipts are diagnostic evidence, not cryptographic attestation.

Keep connection states distinct: configured, launch requested, connected, invocation observed, and result verified. A green configuration indicator must not become a live verification badge. Simulation must never append an apparent live MCP trace.

The backend owns an allowlisted server catalog. Optional existing MCP integrations use administrator/user-maintained local backend configuration. Do not overwrite the user's existing Kiro settings or assume session-supplied definitions disable globally configured tools. See [MCP configuration](https://kiro.dev/docs/mcp/configuration/).

## Local transport and lifecycle

Bind HTTP and WebSocket listeners to loopback. Validate allowed Host and Origin values and complete the build contract's local token handshake before accepting control requests. Never put that token in logs or a shareable URL. Local browser restrictions complement session ownership checks; they do not replace them.

Keep ACP and MCP stdout exclusively for protocol messages. Send diagnostics to stderr and expose only bounded, redacted diagnostics in the UI. Continue reading messages while a prompt or permission request is pending. Cancellation and shutdown must clean up child processes without terminating unrelated Kiro sessions.

## Optional hosted application

**ACP applications can be web applications.** For a later hosted test, the browser connects to a hosted backend, and that backend runs Kiro. Browser users do not need to install the CLI. The frontend and persistent backend can run together on an approved service, or the frontend can be hosted separately.

A local MCP process then runs on the backend host; remote MCP connections also originate there. Workspace files remain on that host unless the application deliberately transfers them. Workstation sign-in credentials and private-network access do not automatically exist in the hosted environment. Frontend SSO authenticates access to the application; Kiro authorization and MCP authorization remain separate. A badge/SSO login to the page does not automatically provide agent credentials.

Prepare an optional deployment profile and reviewable container plan after the local proof. Begin with one hosted user. Team access requires explicit isolation of sessions, workspaces, credentials, and authorization, plus an AWS-supported identity and billing arrangement. ACP itself supplies none of those deployment guarantees. Do not deploy cloud infrastructure merely to complete the local stages.

Vercel can host a future frontend. Its current Functions support WebSockets in beta, but connections are duration-bound and reconnects may reach another instance. A persistent Kiro worker should have an independently managed lifecycle. This is an architectural recommendation based on [Vercel's documented connection behavior](https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections), not a claim that WebSockets are unavailable.
