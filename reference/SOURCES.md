# Official references and version notes

Checked **2026-12-09**. These are primary sources. Recheck the current page and the actual installed CLI in Prompt 00; organization-approved versions can differ from the newest documentation.

## Kiro

| Source | Used for |
|---|---|
| [ACP integrations](https://kiro.dev/docs/acp/) | Custom ACP clients, ACP/MCP boundary, capability negotiation |
| [CLI ACP setup](https://kiro.dev/docs/cli/acp/) | Starting an ACP agent, sign-in, supported editor setup, version caveats |
| [V3 ACP migration](https://kiro.dev/docs/cli/v3/acp-migration/) | V3 launch, callbacks, extension negotiation, session inputs, completion semantics |
| [CLI overview](https://kiro.dev/docs/cli/) | CLI runtime and shared agent capabilities |
| [Installation](https://kiro.dev/docs/getting-started/installation/) | Current supported operating systems and installers |
| [Authentication](https://kiro.dev/docs/getting-started/authentication/) | Organization URL/region, GovCloud routing, remote login, API-key scope |
| [CLI command reference](https://kiro.dev/docs/reference/cli-commands/) | Version-supported login and launch arguments |
| [MCP configuration](https://kiro.dev/docs/mcp/configuration/) | Workspace/user configuration, local/remote servers, credentials |
| [Custom GovCloud OIDC](https://kiro.dev/docs/enterprise/govcloud/custom-oidc/) | Organization identity/profile details; optional future shared deployment |
| [Kiro FAQ](https://kiro.dev/faq/) | Supported subscription uses and limitations |

The user stated that their organization uses secure badge/SSO. This is an environment requirement from the user, not a claim that every identity provider and remote sign-in flow supports every badge mechanism.

## ACP and MCP

| Source | Used for |
|---|---|
| [ACP initialization](https://agentclientprotocol.com/protocol/v1/initialization) | Protocol version, client/agent capabilities, authentication advertisement |
| [ACP session setup](https://agentclientprotocol.com/protocol/v1/session-setup) | Working directory, MCP inputs, session IDs, load semantics |
| [ACP prompt turn](https://agentclientprotocol.com/protocol/v1/prompt-turn) | Prompt execution, incremental updates, tool events, cancellation |
| [ACP tool calls](https://agentclientprotocol.com/protocol/v1/tool-calls) | Tool status and permission request/response lifecycle |
| [ACP transports](https://agentclientprotocol.com/protocol/v1/transports) | JSON-RPC framing over stdio and custom transports |
| [Official ACP TypeScript SDK](https://agentclientprotocol.github.io/typescript-sdk/) | Current client API and stable versus preview entry points |
| [Official ACP SDK repository](https://github.com/agentclientprotocol/typescript-sdk) | Current examples, package engines, tests, changelog |
| [MCP documentation](https://modelcontextprotocol.io/docs/getting-started/intro) | MCP concepts and supported SDK navigation |
| [Official MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) | Real server/client implementation and current compatible APIs |

## Optional hosting

- [Vercel WebSocket behavior and limits](https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections): current Functions can support WebSockets, but connection duration and instance placement constrain in-memory process/session lifetime. A persistent agent worker is a design recommendation, not a claim that Vercel cannot handle WebSockets.

## Interpretation boundaries

- Kiro's harness version, ACP protocol version, and SDK package version are different identifiers. Both Kiro V2 and V3 can negotiate ACP protocol version 1.
- The documented `kiro-cli acp` integration uses stdio. Kiro's own cloud interfaces do not establish a general public hosted ACP endpoint for arbitrary applications.
- A successful initialization or login is not proof that a demo MCP tool ran or that a particular organizational deployment is approved.
- The general authentication guide documents API keys for non-interactive CLI work. This project uses organization CLI sign-in; it does not assume an API key can replace the interactive badge/SSO flow.
- Kiro documents custom ACP clients. Its FAQ permits supported development uses and restricts third-party harnesses routing outside supported interfaces. Confirm the identity/subscription arrangement for a shared hosted application; do not extrapolate one user's login into an organizational service entitlement.

## Facts supplied by this repository

The fixture records, expected sums, UI design, stage order, and architecture recommendations are project design decisions. They are not represented as vendor-provided code or production aircraft data.
