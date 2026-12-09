# Prompt 06 — Verify the prototype and finish the handoff

## Run this instruction

Read the shared contract, implementation plan, progress, and all existing code. Complete the local prototype by resolving concrete failures, validating the intended workflow, and making the run instructions accurate. This stage is not an invitation to add unrelated features.

## Focused verification

Run the documented clean install, typecheck, build, and test commands. Verify the compiled application as well as the development server. Check a fresh checkout path so the app does not depend on an uncommitted absolute directory or a stale build artifact.

The meaningful checks are:

| Area | Evidence needed |
|---|---|
| Simulation | Streamed response, tool card, approval/rejection, cancellation, failure states |
| Real MCP | Real protocol initialization/discovery/invocation for all three demo tools |
| Data correctness | Supplied numeric/date/error expectations independently checked |
| ACP bridge | Callback processing during a prompt, response correlation, unsupported request handling |
| Ownership | Foreign/stale permission decisions and duplicate prompt submissions rejected |
| Process lifecycle | Startup failure, process death, cancellation, disconnect, and bounded cleanup |
| Local browser boundary | Expected origin succeeds, unexpected origin fails, unsafe configuration input rejected |
| Evidence integrity | Simulation, direct MCP, partial live evidence, and fully correlated live evidence stay distinct |
| Live Kiro | Actual approved CLI/organization session and response, if available |
| Live Kiro → MCP | Matching actual ACP tool output and real MCP receipt, if available |

Use test doubles only for the protocol/failure cases they are meant to prove. Never classify a mock as a live Kiro/GovCloud pass. CI must not invoke paid live Kiro sessions or require badge/SSO credentials.

If useful, add a minimal CI workflow for typecheck/build/focused tests and direct synthetic MCP checks. Give it only the permissions it needs. Avoid a large test suite that merely restates implementation details.

## Real browser inspection

Open the running app using the available browser automation tool, inspect the layout, and exercise the main interaction. Capture screenshots of the initial screen, activity/results, a permission request, and an error/recovery state. Label each screenshot with simulation/live context. Include a narrow viewport inspection. Do not generate fictional screenshots or silently replace a failed screenshot with a design mockup.

Store only intentionally sanitized demonstration screenshots in `docs/screenshots/`. Review them for organization URLs, identities, tokens, sensitive tool output, and raw diagnostics before committing. If live access is unavailable, simulation screenshots are appropriate when labeled.

## Finish the documentation

Update the root README so it clearly distinguishes implemented application features from the retained build prompt series. Include exact startup commands, mode selection, and links to requirements and troubleshooting.

Update `docs/REQUIREMENTS_AND_SETUP.md` to match the actual scripts and configuration. Cover:

- Approved runtime/CLI prerequisites and the versions actually tested.
- Organization URL and directory-region setup, with secure badge/SSO handled by official sign-in.
- How to run simulation without a Kiro installation.
- How to complete organization sign-in locally and reconnect after expiry.
- How to launch the real demo MCP and use the starter prompts.
- How to configure an additional approved server on the backend.
- How to stop the application and remove only its own ignored runtime data.

Create `docs/VERIFICATION.md` with a table of **PASS / FAIL / NOT RUN / PARTIAL**, commands, date, mode, observed versions, and safe evidence references. Do not commit raw credentials or complete local diagnostic dumps. A missing badge-enabled environment must remain an explicit live verification limitation.

Reconcile architecture diagrams, package paths, command names, and environment examples. Remove stale promises and nonexistent links. Explain that the current local prototype has one owner, conversation, and turn; shared hosting is not established by this stage.

## Definition of done

The app has a usable local startup, explicit simulation/live modes, a real MCP service, a functional ACP adapter, clear approval/cancellation behavior, and honest evidence. All achievable focused checks pass. Any unavailable live checks have exact reproduction steps.

Do not label the application production-ready solely because automated checks pass. Do not deploy it or place real work data into the repository as part of this stage.

## Handoff

Summarize what works, the actual proof level achieved, how the user starts it, known limits, and the optional next stage: `07_web_deployment_preparation.md`. Commit through the repository's normal workflow when authorized by the user/session; do not publish cloud resources.
