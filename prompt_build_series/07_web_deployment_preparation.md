# Prompt 07 — Prepare an optional hosted web application

## Run this instruction

Read the shared contract, local verification report, requirements, and architecture. Prepare a reviewable hosted deployment profile for ACP Test. **Prepare code, container/configuration artifacts, and a deployment plan; do not provision services, publish a site, or change organization identity settings in this stage.**

## Goal and architecture

The browser should be able to use ACP Test without Kiro CLI installed on the user's workstation. The approved server/container runs the application backend and Kiro CLI, speaks ACP locally to that process, and reaches the permitted MCP services.

Start with the smallest hosted target: **one authorized user**, one agent process, one conversation, one turn, on an approved persistent runtime. The web UI and backend can be served together. A separately hosted frontend is optional and requires an explicit authenticated connection to the persistent backend.

Do not assume that Kiro supplies a general public ACP endpoint for this app. Use the documented approved CLI integration unless a separately verified supported remote service is supplied by the organization.

## Hosting requirements to establish

Document the target's ability to:

- Execute the approved Kiro CLI and selected Node runtime.
- Keep an agent subprocess alive across browser request/stream lifetimes.
- Reach the approved GovCloud Kiro/authentication endpoints and selected MCP servers.
- Serve authenticated HTTPS and the chosen bidirectional browser connection.
- Preserve or deliberately expire the app's controlled workspace and necessary credential/session state.
- Stop or recover owned processes and route reconnects to the correct owner/session.

An agent process hosted on a server sees that server's filesystem and network. It does not automatically see a user's laptop, badge reader, repositories, or local MCP servers. Document which server-side workspace and MCP routes are actually available.

Avoid claiming that ordinary serverless request memory is durable. If a platform supports WebSockets, still check its connection duration, instance placement, subprocess, storage, and reconnect behavior. A persistent backend/worker is the default design for this prototype.

## Badge/SSO and Kiro authorization

Produce a short identity design with three separate connections:

1. **Person → web application:** the organization's approved SSO/badge authentication protects the UI and application API.
2. **Application runtime → Kiro:** a supported Kiro organization authorization flow establishes the agent's identity, subscription, region/profile, and renewal behavior.
3. **Kiro → MCP service:** each downstream service uses the organization's supported authorization for the allowed actions.

Do not treat an app SSO session as a Kiro token. Do not forward generic IdP tokens to Kiro or MCP services unless the documented integration explicitly accepts the audience/scopes and the organization supplies the design.

Do not read a badge, collect a PIN, export browser cookies, copy a developer's CLI credential files, or invent an unattended service-account flow. Establish how the actual hosted runtime completes supported organization sign-in, whether browser/device flow is available for this identity provider, and what happens when badge/SSO authorization expires. Some remote sign-in methods can be unavailable or disabled; record that as a deployment prerequisite.

Default to CLI-owned Kiro authentication. Client-owned ACP authentication may be investigated as a separate documented extension, but it is not enabled just by setting a flag: it requires an approved token acquisition/renewal implementation and the actual version-supported callback.

If the organization has not supplied a supported hosted identity arrangement, the deliverable is a working simulated/container profile plus a clearly marked live-auth prerequisite. Do not present it as a deployed live GovCloud service.

## Code and deployment artifacts

Prepare a container or equivalent approved-runtime package with reproducible build steps, an unprivileged runtime user, a clear Kiro binary installation/mount requirement, explicit working directories, and graceful process shutdown. Do not bake credentials, actual organization URLs, or a user's Kiro home directory into an image. Use the approved installation source and verify whatever package checksum/version process the environment actually provides.

Add health/readiness behavior that distinguishes a healthy web process, a configured CLI, authenticated Kiro readiness, and observed MCP availability. A green HTTP liveness check must not imply successful SSO or a real tool call.

Define the reverse-proxy/session boundary, TLS termination, connection timeouts, and WebSocket origin checks. Replace the local bootstrap with the approved authenticated web-app flow; do not put the local per-launch secret into a public page and call it hosted authentication.

Provide a single-user allowlist/identity binding appropriate to the supplied auth integration. Backend checks must bind prompts, tool events, approvals, receipts, and session recovery to that authenticated owner. If no auth integration is supplied, live hosted access must remain unavailable; use a clearly labeled private development simulation for container checks.

## Shared team use is a distinct extension

Document, rather than silently implement, the additional decisions needed for multiple teammates: per-user Kiro authorization/subscription arrangement, workspace and process isolation, MCP identity propagation, scoped approvals, ownership on reconnect, concurrency limits, data retention, and operational responsibility. Confirm that the intended use is supported by the organization's Kiro arrangement. Do not route every teammate through one developer's login by default.

## Validation and handoff

Build the deployment artifact and run the local container/profile with synthetic data when possible. Verify startup, controlled shutdown, rejected unauthenticated/foreign-owner actions, expected browser connection behavior, and loss/expiry of authentication. Use mocks only for clearly labeled identity tests.

Create `docs/WEB_DEPLOYMENT_PLAN.md` containing architecture, selected target or unresolved choices, exact deploy/run commands, required administrator inputs, identity/renewal sequence, persistence and reconnect decisions, rollback/stop steps, and PASS/FAIL/NOT RUN results. Include a small diagram separating web SSO, Kiro authorization, and MCP authorization.

End with the concrete reviewable artifacts and remaining prerequisites. Actual provisioning and deployment require a later user instruction; do not claim a live URL exists unless one was actually deployed in an authorized subsequent task.
