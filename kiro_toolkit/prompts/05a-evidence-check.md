# 05a · Evidence Check

Follow [the shared contract](../CONTRACT.md). Build an offline reviewer that answers “Which claims in this turn can I trust, and what is still missing?” Read [BUILD_CONTRACT](../../prompt_build_series/BUILD_CONTRACT.md) sections 5, 6 and 8, both [reference fixtures](../../reference/) and the Stage 00 evidence types. Run the harness checks first. Use local fixtures without starting the browser, backend or Kiro. Keep the network disabled. Leave live work `NOT RUN`.

## Build

Implement a TypeScript library and register the `evidence-check` command under `packages/kiro-toolkit/src/evidence-check/`. Consume Stage 00 normalized evidence in standalone mode. When the base application exists, adapt its private logs through the same interface. Never execute a command or open an arbitrary path supplied by a claim.

1. Accept a trusted task manifest, independent observation store and untrusted typed claims. Require exactly one value or explicit withholding per obligation. Reject duplicate keys, extra fields, malformed references, invalid units and booleans used as counts. Derive the expected principal, workspace, scope, session, turn, query and snapshot from the trusted assignment. Never copy ownership from a submission or relabel an unrelated receipt to fit.
2. For ACP observations match the prompt request and ordered ACP updates to a successful terminal response. Join the tool-call ID to its observed result. Require a unique matching server record for each cited MCP invocation by tool identity, normalized arguments, processRunId, receiptId, timestamp, classification, snapshot and result digest. If the installed surface hides required facts, withhold the claim. Deduplicate identical retransmissions. Reject conflicting terminals, stale replay, missing pages, repeated cursors, a null continuation on a nonterminal page, any page after a terminal cursor and mixed revisions. Distinguish permission denial, MCP `isError`, RPC failure, cancellation and disconnect. Accept equivalent supported text or structured results and reject disagreement. Missing correlation stays partial. Keep simulation, direct MCP and Kiro evidence separate.
   For direct MCP, require client request/result and server receipt correlation without manufacturing ACP events. Local tests use trusted runner records. Keep synthetic verdicts in their own namespace. Replace the 03 notebook test double with a verified adapter. Run its dependency, invalidation and replay tests with real verifier outputs.

3. Grade execution, returned data and final answer independently. Recompute CC4 actual hours from authorized source rows in integer quarter-hours with inclusive UTC bounds. Check exact values, counts, sorted contributor IDs and all aircraft groups. Compare the full typed answer against both the observation and independent calculation. Reject contradictory prose presented as verified, outstanding obligations on a complete answer and successful data claims on error results.
4. For “patch applied” compare the intended edits against observed before/after tree digests and allowed paths. For “tests passed” require a trusted runner record bound to that exact patched tree, test selection, unchanged evaluator digest, successful exit and observed case outcomes. Track skipped, failed and unexecuted cases. Separately require independent behavioral checks for “bug fixed.” Keep pending review visible.
5. Render only checked fields with reason codes and the smallest authorized next check. Label truthful withholding explicitly. Withholding every claim cannot earn acceptance. Offer an inactive workspace Stop hook audit template outside auto-discovery. It reads existing evidence once, reports gaps, never launches another turn and makes no enforcement claim.

## Test

Implement `--example inclusive-week` to replay a labeled synthetic example with the harness and document its exact local invocation in `docs/kiro-toolkit/evidence-check.md`. Show the question “Which aircraft contributed CC4 hours from December 1 through 7, 2026?” Expect 12.25 hours across six jobs, with 3.75, 4.75 and 3.75 hours for DEMO-101 through DEMO-103 respectively. Change only the final answer to 112.25. The recorded invocation remains valid and the numeric claim fails.

~~~sh
npm run toolkit -- evidence-check --help
npm run toolkit -- evidence-check --example inclusive-week
npm run toolkit:test -- evidence-check
npm run toolkit:check
~~~

Freeze these controls before implementation. Use all five summary fixtures, the job lookup, four structured error cases and two different correct repairs. Add separate regressions for wrong grouping at equal total, stale evidence, a foreign receipt paired with matching forged owner fields, wrong arguments on a second tool, omitted last page, conflicting text, replay, duplicate IDs, malformed reference objects, a successful tool followed separately by cancellation and by an RPC error, a complete answer with an error code, post-test patch edits, zero tests collected, modified tests, failing exit with optimistic logs, a passing unrelated suite and a receipt whose tool name differs from the requested tool. Test justified partial withholding and all-withheld responses. Reject mandatory fields hidden as optional, claims both submitted and withheld, and a complete answer with open obligations. Exercise a missing base application and a disabled hook.

## Decide

Compare against receipt presence plus successful exit on identical inputs. Require 12/12 correct positive dispositions including exact errors, zero false exports across at least 14 invalid cases, zero false holds on supported fields and both withholding cases classified correctly. Require a demonstrated baseline false export. Count crashes and missing outputs as failures. Show accepted assignments, complete claims, independently verified claims and erroneous verified claims separately. Conditional error is undefined when nothing is verified.

## Handoff

Record commands, denominators, baseline differences, failures and limitations through the shared results contract. Hand off the versioned verifier, example, minimal failing trace and reason-code reference. Explain which fields require a trusted producer and why local logs alone cannot authenticate a remote session. Leave the audit template inactive.
