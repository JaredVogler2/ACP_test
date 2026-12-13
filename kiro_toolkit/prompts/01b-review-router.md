# 01b · Review Router

Follow [the shared contract](../CONTRACT.md). Build an advisory TypeScript library and CLI in `packages/kiro-toolkit/src/review-router/`. A developer with an uncertain answer should see one recommended next step, its evidence requirements and the reason to stop if no safe step remains. Use the Stage 00 harness and Stage 01a plans with local synthetic records. The base ACP application and later toolkit modules are optional. Never dispatch a worker, call an external tool, request permission or trigger another model turn.

## Build

Accept a bounded record with a task ID, candidate digest, unresolved obligations and dependencies, authorized evidence handles, owner, snapshot, coverage, prior reads, remaining calls and packet bytes. Use the Stage 00 event types. Connect later Evidence Check and Work Notebook exports during final integration. Include standalone fixtures with the same fields. Reject missing authority, conflicting versions and unsafe handles. A stop with unresolved work must explicitly identify the gap and withhold certification.

Implement this fixed policy first. Expand when an authorized read can resolve a named gap within limits. Otherwise delegate when an eligible read-only reviewer can answer a specific question within limits. Otherwise stop. Show eligibility and rejection reasons for all three actions.

Add an optional enhanced policy that chooses between eligible actions using observable signals such as repeated unproductive reads, dependencies across sources and the scope of a proposed review. Never give it expected answers, reviewer outcomes, scenario names or hidden grades. For a missing terminal page recommend one bounded read. For equal totals with conflicting aircraft attribution, show which two records a reviewer should reconcile. For a patch whose tests predate the latest edit, withhold the test-pass claim and request current evidence. For expired authority stop and request revalidation.

Emit a proposed packet containing one question, its acceptance condition, scope, revision, allowed handles, outstanding uncertainty and limits. Include a disabled Kiro custom-agent example in the template area. Use an explicit read-only tool list, scoped permission rules and disabled automatic MCP and Power inclusion. Exclude writes, shell, network and further delegation. Keep it outside active agent directories. Describe permission enforcement and native subagent behavior as unverified.

## Test

Implement these offline commands. The advice example should display both eligible actions on a disputed breakdown, the fixed choice, the alternative and the evidence still needed.

```sh
npm run toolkit -- review-router --help
npm run toolkit -- review-router advise --example
npm run toolkit -- review-router compare --example
npm run toolkit:test -- review-router
npm run toolkit:check
```

Preregister paired assignments, held-out families, action limits and decision rule before comparison. Include stop-only, expand-only when eligible, delegate-only when eligible, the fixed policy and enhanced policy. Use identical eligibility checks and limits for all arms. Allow one optional action, at most two simulated reads and 2,048 packet bytes per assignment in each arm. Reject a proposed action whose full cost cannot fit. Replay identical starting artifacts with the same simulated read and reviewer functions. Grade frozen before and after answers independently. Verify each returned citation against actual synthetic source bytes and the current scope. Ignore a reviewer's self-reported success.

Lab-002 scripted acceptance was 18/24 for evidence-conditioned review and 12/24 for each single-action baseline. The fixed policy can make the same choices on those families. Add at least 24 new held-out cases across four families with both actions eligible, including successful expansion, misleading but current reviewer advice, a stale citation and a repeated read that cannot resolve an interaction. Force a timeout, oversized packet, exhausted allowance, lost reply and no-op review. Retain missing outcomes. Check that duplicate recommendations and replay cannot cause dispatch.

## Decide

Keep the fixed policy as default. Advance the enhanced policy only to another offline test if it beats every baseline by at least two accepted assignments at equal limits, introduces zero unauthorized recommendations or unsupported certifications and increases neither abandoned obligations nor spoiled correct answers. Report gains, losses, ties, missing grades, calls and packet bytes by family. Count all assignments in acceptance. A failed safety check blocks both recommendations. Report a tie or negative result plainly.

## Handoff

Write `docs/kiro-toolkit/review-router.md` with example advice, commands, gate results, template location and how to disable the enhanced policy. Use the shared results writer for sanitized paired decisions, limits, hashes and failures. Label modeled actions simulated. Mark live Kiro, actual reviewer quality, human time and credit impact NOT RUN.
