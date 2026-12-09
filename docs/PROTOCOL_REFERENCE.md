# ACP and MCP implementation reference

Use the [build contract](../prompt_build_series/BUILD_CONTRACT.md) for application schemas. This reference explains the protocol responsibilities. Detect the approved installed Kiro version and use its negotiated capabilities; a current website's feature list does not prove support in that installation.

## Protocol versions and SDK

Kiro's agent harness version, the ACP wire-protocol version, and the TypeScript SDK version are independent. Do not choose ACP v2 because a Kiro harness is called V2 or V3.

The [official TypeScript SDK](https://agentclientprotocol.github.io/typescript-sdk/) currently provides stable ACP v1 through `@agentclientprotocol/sdk`; its experimental v2 entrypoint is preview. Pin the implementation's tested dependency versions. Use the API and examples belonging to those pinned versions, rather than copying constructors from an older SDK tutorial.

The documented local transport uses UTF-8 JSON-RPC messages delimited by newlines. The client starts the agent subprocess, writes requests to stdin, and reads responses, notifications, and callbacks from stdout. JSON encoders must escape newlines inside strings. Diagnostics belong on stderr. See [ACP transports](https://agentclientprotocol.com/protocol/v1/transports).

## Core lifecycle

```mermaid
sequenceDiagram
    participant U as Browser
    participant B as Backend client
    participant K as Kiro agent
    participant M as Demo MCP
    B->>K: initialize
    K-->>B: Version and capabilities
    B->>K: session/new
    K-->>B: sessionId
    U->>B: Submit prompt
    B->>K: session/prompt
    opt Permission required by agent
        K->>B: session/request_permission
        B->>U: Present supplied choices
        U->>B: Select choice
        B-->>K: Permission response
    end
    K->>M: Invoke demo tool
    M-->>K: Result and execution receipt
    K-->>B: session/update notifications
    B-->>U: Streamed content and activity
    K-->>B: Prompt result and stop reason
```

1. **Start transport.** Launch the approved CLI using validated arguments and `shell: false`; attach handlers before sending requests.
2. **Initialize.** Send `initialize` with the supported protocol version, client identification, and capabilities actually implemented. Inspect the reply and stop clearly if the version is unsupported.
3. **Authenticate as required.** For this MVP, rely on the user's existing CLI organization sign-in and its organization-page badge/SSO flow. An authentication error becomes an actionable setup status, not an attempt to extract tokens or bypass sign-in. Web-app login is a separate concern.
4. **Create a session.** Send `session/new` with the absolute controlled `cwd` and supported MCP definitions. Retain the returned `sessionId` server-side.
5. **Submit a prompt.** Send `session/prompt` using that session ID and a text content block. Allow only one active turn.
6. **Process messages concurrently.** Handle streamed updates, tool activity, permission requests, errors, and termination while the prompt is pending.
7. **Complete or cancel.** Observe the prompt result and stop reason. Keep cancellation distinct from successful completion and process failure.

See [initialization](https://agentclientprotocol.com/protocol/v1/initialization), [session setup](https://agentclientprotocol.com/protocol/v1/session-setup), and [prompt turns](https://agentclientprotocol.com/protocol/v1/prompt-turn).

## Required message handling

| Method/event | Client responsibility |
|---|---|
| `initialize` | Negotiate version; record capabilities and authentication requirements. |
| `session/new` | Supply controlled workspace and MCP inputs; retain session ID. |
| `session/prompt` | Send user content and keep processing callbacks until completion. |
| `session/update` | Render supported message/tool/status variants; tolerate unknown variants. |
| `session/request_permission` | Associate the request with the owning browser session and return its selected supported option. |
| `session/cancel` | Request cancellation; keep consuming updates and final completion. |
| JSON-RPC error | Surface a useful, redacted error; settle the affected pending request. |
| Process exit/disconnect | Clear pending state, settle permissions, and perform bounded cleanup. |

Permission responses must use the option identifiers supplied by the agent. Do not fabricate choices, silently select an “always allow” option, or claim that every MCP call necessarily produces a permission prompt. Actual behavior depends on Kiro's active permissions.

Advertise filesystem and terminal callbacks only if implemented. Unsupported agent-to-client requests must receive an explicit JSON-RPC error; ignoring them can leave Kiro waiting indefinitely. Unknown optional metadata can be ignored safely. Kiro extensions require capability checks and version-appropriate handlers. See [Kiro client guidance](https://kiro.dev/docs/acp/).

## MCP session inputs and reconnects

ACP session setup can carry MCP server definitions. Standard stdio definitions describe a server name, executable, arguments, and environment entries; remote transports require the corresponding advertised support. Build these definitions from the backend-owned catalog. Do not forward arbitrary browser-supplied commands, environment values, or URLs.

`cwd` is an absolute path on the agent host. A browser file path is not automatically available to Kiro. Project settings seeded in that workspace and the CLI's existing configuration may also influence the session; verify actual tool execution instead of assuming a particular configuration merge.

Loading prior sessions is conditional. When the negotiated agent supports `session/load`, resupply the required workspace and MCP definitions rather than assuming connections survived a restart. Other resume/list/close methods must also be capability-gated. The local MVP can offer a clear “start a new session” recovery path where continuation is unsupported. See [ACP session persistence](https://agentclientprotocol.com/protocol/v1/session-setup).

## Evidence and transport portability

ACP tool cards describe what the agent reports. The demo server's independently generated `receiptId` and current `processRunId` trace establish whether the local tool actually executed. Fully verifying the Kiro route also requires correlation with its real tool result/event; when that evidence is unavailable, report partial evidence. A direct MCP invocation proves the MCP server separately. Keep simulated events, agent-reported activity, observed invocations, and verified results distinguishable.

For a later web deployment, the browser-to-backend transport may use HTTP/WebSocket while backend-to-Kiro remains stdio. ACP permits custom transports, but this does not identify a generic hosted Kiro API or authorize reuse of an account across users. Hosting moves the process and its workspace; it does not change the core initialization, capability, permission, and session obligations.
