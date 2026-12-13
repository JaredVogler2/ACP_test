# Shared Kiro toolkit build contract

Read this once per stage with the selected file in [prompts](prompts/). The deliverable of each prompt is working, tested software, an operator guide and a recorded outcome. Use the current repository. Do not prepare another series of prompts instead of implementing the stage.

## One step per request

1. Read repository instructions, [the original product contract](../prompt_build_series/BUILD_CONTRACT.md), the selected prompt and the latest entry in `docs/kiro-toolkit/PROGRESS.md` if present. Check branch, working state and predecessor digests. Preserve unrelated work. Use a feature branch, never push to main. No remote publication through these prompts. Stage IDs here belong only to the toolkit. The older app contract governs compatibility when the two products meet. Its live setup, hosting and browser tasks are outside this series.
2. Follow [the sequence](series.json). Start with 00. Implement only the requested step. Do not run the separate application prompts as dependencies. When the application is absent, implement a standalone package compatible with its documented interfaces. Use explicit local fixture adapters for unavailable components. Label the absent adapter or surface NOT RUN. Never present fixture behavior as an installed capability.
3. Before each comparison freeze [a plan](templates/plan.md) at `docs/kiro-toolkit/plans/<id>-<slug>.md` and its evaluator inputs in a local commit. Record the first expected failure, then implement. Commit measured code separately before scoring. If Git writes are unavailable, preserve the uncommitted implementation, mark formal evaluation NOT RUN and name the missing prerequisite. Ordinary implementation tests may still run. Keep plans, tests and implementation separable for review.
   For steps without a comparison, freeze the acceptance manifest and its scope before implementation and record the measured code commit before the acceptance run. Measure the relevant module, used shared functions, runtime configuration, tests and input digests. Registration of an independent later module alone does not invalidate an earlier step. Record module-to-file dependencies explicitly. If a shared dependency changes, rerun affected checks and reference unchanged predecessors by their original immutable records.
4. Use red, green and regression checks, including positive and negative examples, failure paths and rollback. Run the stage commands from the repository root. Preserve nonzero status and the failing input ID. Never silently retry, edit an expectation to pass, select a favorable run or dilute a threshold. New measured code needs a fresh run and invalidates dependent results. Keep old results.
5. Record the handoff, suggest exactly one next prompt, then stop. If the gate fails, report the repair or fallback. An honest negative comparison permits the next stage with its safe baseline. A failed safety check blocks any dependent use. Resume a stage without repeating a dispatched action.

## Boundaries

- This series builds tools locally. Live trial budget is **0**. No Kiro subprocess, model call, agent dispatch, sign-in, credential access, user settings changes, cloud provisioning, external data or real enterprise connectors. Do not send content to another service. The interactive Kiro session building the software is separate from its experiments and may itself use the operator's subscription.
- Reuse approved local dependencies. Verify compatibility from the existing lockfile, installed metadata and approved documentation. If fetching packages is disallowed or unavailable, finish independent work and record the missing dependency. Use the official MCP SDK for direct MCP and compatible official ACP types where needed. Never fabricate successful transport. Package scripts and automated tests must work without outbound connections after dependencies are present.
- Preserve the original three MCP tool names, permissions, arguments, outputs, fixture files and application modes. New MCP variants use an isolated opt-in server. Keep examples under `packages/kiro-toolkit/examples/<slug>/`, outside auto-discovery. Never change active hooks, agents, steering, Powers, permissions or global configuration. A document or skill gives guidance. Backend code must enforce scope, completion and access independently.
- Recheck [surface limitations](SURFACES.md) for the installed version before specifying a native file. An unsupported event uses the explicit CLI or manual skill workflow. Keep every real workspace integration inactive through 06. Isolated test installations may exercise one eligible candidate at a time. No hook may start a new agent turn, grant permission, send telemetry or recursively invoke itself.

## Shared data and trust

Use strict, versioned TypeScript interfaces and runtime validation. Define the types once in Stage 00. Store only data in manifests and examples. Resolve commands, readers, directories and executable adapters exclusively through the trusted implementation's allowlist.

| Record | Minimum content |
|---|---|
| TaskPlan | task ID, revision, request digest, scope, requirements with stable IDs, prerequisites, acceptance checks, allowed tool IDs, stop limits, unresolved questions |
| Observation | originating mode, run, assignment, attempt, scope, owner, workspace, session, turn, request and call IDs where applicable, ordered event, process and receipt IDs, tool, normalized arguments, snapshot, page coverage, outcome, evidence digest |
| Check | requirement IDs, test selection, trusted evaluator revision, input and artifact digests, expected/actual comparison, status, reason |
| Verdict | assignment, artifact and plan digests, obligation ID, evidence references, scope, revision, completeness, supported/withheld/contradicted decision, independent grade, open obligations |
| Attempt | unique ID and parent, intent before dispatch, terminal state or uncertainty, source, calls, per-unit measurements and missing reasons |
| StageResult | version, run ID, stage, plan and code commits, source hashes, test outcomes, control results, arms, assignment counts, paired differences, effect, decision, limitations and next action |

Separate trusted assignment context and independent observations from proposed claims. Neither caller-provided ownership nor a pasted digest establishes identity. Preserve the difference between an observed action, a successful turn, a complete claim, an accepted answer and an independently supported fact. Only 05a can issue an operational verdict. Earlier stages may use test doubles in isolated synthetic runs. Unknown values use null with a reason. Zero requires an observed zero. Conditional rates with zero denominator are undefined.

## Results and gates

Put private data under the ignored `.runtime/kiro-toolkit/<run-id>/<id>/`. Assign an unpredictable, path-safe run ID per invocation and keep a study index of stage IDs and run IDs. Reuse a run ID only to inspect or safely resume its original stage. Retain an append-only attempt ledger, evaluator-only inputs and bounded artifacts with restrictive local permissions. Refuse links, traversal, unsupported formats, duplicate keys and unsafe replacements. Never put secrets, private prompts, full source payloads, user paths or identifiers in a public report. Local hashes detect drift within a trusted checkout. They do not authenticate a remote observer.

Label deterministic offline, simulated, scripted, direct MCP, live Kiro, human-graded, documented, estimated and unverified separately. Treat simulated verification as a rehearsal. Preserve attribution and units. Never turn characters, packet size or simulated units into tokens, credits, currency or time.

| Decision | Meaning and action |
|---|---|
| PASS | Every required safety and functional check passed and any prespecified improvement met its floor. Eligible for offline review only. |
| NEGATIVE | Valid comparison missed its target or tied a required strict improvement. Keep the simpler baseline. |
| INCONCLUSIVE | Missing grade, incomplete cohort or missing primary measurement prevents a decision. Keep the baseline. |
| NOT RUN | No execution. Name the missing prerequisite. Report live tests separately. |
| FAIL | Broken safety invariant, control, evidence or required implementation check. Block dependent use. |

Record functional readiness separately from experimental benefit. Abandonment, timeout, crash, unstarted and unknown outcomes remain in assignment counts. Use exact finite counts. Report changes in both directions within pairs. Do not imply transfer from a self-authored split. A missing result, edited plan, wrong implementation hash, unsupported surface or stale input disables the affected candidate. A test PASS never activates a feature.

## Required handoff

Write `docs/kiro-toolkit/<slug>.md` with what the tool does, its input/output, a copyable example with expected output, target Kiro surfaces, prerequisites, failure recovery, disable/removal instructions, and untested assumptions. Append [the handoff](templates/handoff.md) to `docs/kiro-toolkit/PROGRESS.md`. Record reproducible commands and redacted outcomes. The local results writer emits a private `summary.json` for each stage and a sanitized Markdown draft. Only 05b may generate a shareable results directory after reconciliation. This series never publishes remotely. Use [the return prompt](RETURN.md) to request independent review.
