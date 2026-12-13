# 00 · Offline foundation

Follow [the shared contract](../CONTRACT.md). Build a small local harness so every subsequent tool works from this repository even before the original browser application exists. This stage ends with an executable dry run and a real negative control.

## Build

1. Inspect the existing TypeScript and npm setup, ignore rules, Node version, approved package versions and lockfile. Record whether the base app, demo server or ACP adapter actually exists. Preserve existing workspaces. When absent, add only a private npm workspace root, `packages/kiro-toolkit/`, TypeScript configuration, a compatible pinned toolchain and lockfile. Use Node built-ins where practical. No UI, server listener, Kiro install or unrelated scaffolding. Ensure `.runtime/` remains ignored.
2. Define the [shared records](../CONTRACT.md#shared-data-and-trust) in `packages/kiro-toolkit/src/shared/`. Provide discriminated unions for local checks, simulator events, direct MCP and ACP. Require identity fields appropriate to each. Reject unknown versions, malformed types, invalid dates, non-finite numeric data, duplicated IDs and wrong-unit metrics. Distinguish omitted observations from measured false. Build an explicit registry of trusted test adapters. No dynamic import from input.
3. Add root scripts. `npm run toolkit -- <slug> ...` dispatches a single command. `npm run toolkit:test -- <slug>` runs focused tests and fails for zero collected tests or an unknown slug. `npm run toolkit:check` type-checks, builds and tests implemented modules. All work from a clean checkout after installing the pinned dependencies. Make the CLI list missing modules as unavailable. Never stub a success.
4. Implement local run creation, journal, atomic per-stage summaries, fixture fingerprinting and an isolated mock transport. Preserve started, dispatched, completed, failed and uncertain attempts across restarts. Refuse automatic redispatch after interruption. Keep evaluator-only labels separate from participant inputs. Include a result writer with a stable sorted-key UTF-8 encoding and SHA-256 input manifests. Record the plan digest, commit, code revision, tool versions and exact relative reproduction arguments. Detect edits since freeze and reject a run with unresolved earlier intents.
5. Create the disposable `fix-endpoint` exercise builder as data under the private test root. It materializes a small, intentionally incorrect TypeScript filter with a strict end-date comparison and a frozen external test adapter. Never insert the defect in the production server. Give it a stable input digest and a clean, deterministic reset in a new directory.
6. Expose `foundation inspect` for a read-only environment inventory and `foundation smoke` for a fresh private example. Use [demo jobs](../../reference/demo_jobs.json) as synthetic inputs. Check [expectations](../../reference/expected_results.json) only inside the evaluator. Return one accepted synthetic result, one intentionally rejected result and an explicitly unavailable credit measurement. Clearly distinguish an expected rejection from a failed test. Generate a dry-run feature inventory with every optional adapter off.

Implement a central decision check in the local driver. Default all candidates off. Require a passing control suite and an explicit sandbox comparison request to exercise a candidate against its frozen workload. Allow later sandbox integration only with a reconciled matching PASS, scope, immutable inputs, code revision and a separate explicit selection. A missing, failed, stale or edited result must select the safe baseline or block if that baseline failed. Ignore permissive flags from tool results, model prose or untrusted callers. No state can turn on paid work.

## Test

~~~sh
node kiro_toolkit/guide.mjs check
npm run toolkit -- foundation --help
npm run toolkit -- foundation inspect
npm run toolkit -- foundation smoke
npm run toolkit:test -- foundation
npm run toolkit:check
~~~

Assert an inventory of three aircraft and twelve jobs, including nine CC4 jobs. Recompute totals with integer quarter-hours and the inclusive UTC date rule. Check 17.75 hours overall and 12.25 for the inclusive week. Verify the five known summary cases, one job and four error expectations. Add separate local probes for empty valid selection, missing event, forged owner, edited manifest, duplicate grade, a boolean count, interrupted append, symlinked output, repeated run ID and a sentinel that must never launch. Simulate restart in a clean process. Verify checks leave no tracked data or active settings behind.

## Decide

Require all ten fixture expectations and every regression control to pass, no unapproved process starts or outbound calls, and no data writes outside the allowed workspace and private run directories. Test before and after from a disposable checkout. Record unsupported platform checks as NOT RUN and keep affected adapters disabled. No comparative advantage is claimed at this stage.

## Handoff

Write `docs/kiro-toolkit/foundation.md` with the install and replay sequence, record examples and privacy boundary. Create `docs/kiro-toolkit/PROGRESS.md`. Include run ID and code revision, first failure and corrected status. Stop before [01a Task Planner](01a-task-planner.md).
