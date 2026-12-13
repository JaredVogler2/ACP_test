# 05b · Run Scorecard

Follow [the shared contract](../CONTRACT.md). Build a read-only measurement and reporting layer for Verification. It answers “What did we actually test, what was accepted, what failed, and what did we spend?” Observe all five workflow steps using their existing records. A score cannot grant permission, resolve an obligation or override Evidence Check.

## Build

Implement the TypeScript library and `run-scorecard` CLI in `packages/kiro-toolkit/src/run-scorecard/`. Import the Stage 00 private event store and 05a verdicts. If the original ACP app exists, supply a passive adapter with no process launch. Keep the offline CLI fully usable without it. Read [the protocol reference](../../docs/PROTOCOL_REFERENCE.md). Separate ACP protocol version from harness version. Preserve unsupported tool-load and usage fields as unavailable.

1. Rebuild the assignment manifest from the frozen plan, seed, arm order and workload digests. Verify plan commit precedence over measured code, recorded versions, input and dependency hashes, exact inventory of completed predecessors through the declared checkpoint, evaluator identity, contiguous attempts, terminal records and exactly one independent grade per completed attempt. Recompute deterministic outcomes where possible. Otherwise label reported-only statements. Never infer successful execution from a file name or a supplied status.
2. Join by run, owner, workspace, process, session, turn, request, call and receipt as applicable. Count setup and controls separately. Report assigned, attempted, completed turns, complete claims, accepted, verified, erroneous verified, unsupported complete, abstained, failed, pending and unstarted. Explain overlaps. Count first versus terminal acceptance, paired differences in percentage points, gains, losses, both, neither, missing mates and pending bounds. Missing verification is null. An accepted structured refusal need not be complete.
3. Sum all attempts per assignment before ratios. Count failed calls, recoveries and nested work exactly once. Separate simulated units, actual attributable credits, billing currency, cache reads and writes, tokens, wire bytes, characters, elapsed time and human minutes. Refuse overlapping meter windows, unaccounted children or invented zeros. Show known partial sums, fully metered coverage and missing reasons. Divide aggregate covered cost by accepted assignments in the same fully metered cohort. Show paired cost deltas only on mutually covered pairs. Keep zero-acceptance ratios undefined.
4. Generate a private diagnostic on any integrity failure. When checks pass, create a new local sanitized directory `docs/kiro-toolkit/results/<run-id>/` only on explicit `export`. Produce `summary.json`, `assignments.jsonl`, `report.md` and `checksums.json`. Use a strict allowlist, pseudonymous IDs, evidence labels, actual denominators, plan/code references, units and explicit unavailable values. Hash the other three files. Compare every public aggregate with released rows or mark it unreconstructible. Regenerate the Markdown from the summary. Validate all files before atomic publication. Refuse destination conflicts, links, secret-like data, unexpected files and raw payloads. A byte-identical repeat may succeed without changes.

## Test

~~~sh
npm run toolkit -- run-scorecard --help
npm run toolkit -- run-scorecard demo --case accepted-after-retry
npm run toolkit -- run-scorecard demo --case all-abstain
npm run toolkit:test -- run-scorecard
npm run toolkit:check
~~~

- Simulate successful cost 2, failed cost 1 and success after attempts costing 1 and 2. Expect three assignments, four attempts, two terminal successes, one first success, 6 simulated units and 3 per acceptance. Remove one retry amount. Only the first two assignments are fully covered, with 3 units and one acceptance. Never write simulated amounts to real credit fields.
- Recreate ten scripted assignments with two controls and four pairs. Include a correct invalid-range control. Then make all eight tasks abstain with lower candidate costs. Require no advancement. Test pending, cancelled, child timeout, missing terminal, lost reply after tool completion and restart. Confirm known work stays counted, ambiguous dispatch is never repeated and unknown charges stay unknown.
- Mutate pair IDs, arm order, effect, verification, credit attribution, stage inventory, report and control count one at a time. Recompute public hashes. Require rejection even with valid checksums. Mutate receipt and downstream summary together in a private copy. Rebuild against independently retained inputs. Verify unchanged control success and no partial write on failure.

## Decide

Require exact control arithmetic, rejection of every inconsistent bundle, full reconciliation of available records, zero false promotions and no disclosure of private markers. Compare with checksum-only validation. Require nonzero accepted work in the candidate and primary comparator in each scored cohort before any advance. Deliberate negative controls are reported outside that floor. Apply each earlier stage's stricter floor separately. Never score an unavailable live run as a live pass. A valid negative result must remain publishable.

## Handoff

Write `docs/kiro-toolkit/run-scorecard.md` with demo output, supported import versions and exact local commands for `inspect`, `export` and `verify` by run ID. Include how to audit the trusted input boundary, missing telemetry and what each public field can establish. Do not upload a report. Leave final integration to [06 Final Answer](06-final-answer.md).
