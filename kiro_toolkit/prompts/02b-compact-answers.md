# 02b · Compact Answers

Follow [the shared contract](../CONTRACT.md). Build a tool that answers “Can we send fewer bytes and still reconstruct every required field?” Read [BUILD_CONTRACT](../../prompt_build_series/BUILD_CONTRACT.md) sections 5, 7 and 8 and both [reference fixtures](../../reference/). Use the Stage 00 harness and independent reference checks. Export observations for 04 Requirement Pairs and 05a Evidence Check. Neither is a build dependency. Keep the ordinary summary as the default. Live Kiro is `NOT RUN`. The authorized live budget is zero. Actual credits are unknown.

## Build

Implement a TypeScript library and the `compact-answers` CLI under `packages/kiro-toolkit/src/compact-answers/`. Support standalone operation without the browser, backend or demo server. Provide a separate, disabled by default, read-only stdio MCP profile using the official SDK. Leave all three demo tools, schemas and responses unchanged. Never register the profile automatically.

1. Define a versioned answer contract with typed fields, authorized inputs and explicit derivation rules. Implement `compile`, `encode`, `decode` and a CLI explanation listing transmitted fields, derived fields and assumptions. Search field subsets on development data only. Reject a subset when identical observations require different whole answers. Return a minimal witness by fixture ID. Require a deterministic decoder and exact reconstruction. Among eligible subsets minimize serialized UTF-8 bytes, breaking ties by sorted field names. Freeze the decoder before evaluation.
2. Negotiate the schema and decoder version. Bind each response to scope, normalized query, revision, schema digest, coverage and execution receipt. Verify the certificate against trusted local records. A certificate alone cannot validate derived values. Require text and structured content to agree. On unsupported schema or insufficient coverage, allow one separately authorized ordinary summary read at the required revision. Otherwise abstain and state the missing evidence. Never reuse a stale result or bypass revoked access.
3. Accept the 02a selection and required field list in the workflow driver. Return the exact ordinary summary as the baseline. Emit a normalized Observation for the notebook with safe references to private inputs and the actual coverage status. Report a gap when required fields cannot be represented. Never run an experimental projection on that default path.
4. Offer a development example that reconstructs the complete CC4 response including sorted aircraft counts, hours and source IDs. Use integer quarter-hours and inclusive UTC dates. Never infer aircraft membership from ID spelling.

## Test

~~~sh
npm run toolkit -- compact-answers --help
npm run toolkit -- compact-answers explain --case inclusive-week
npm run toolkit:test -- compact-answers
npm run toolkit:check
~~~

Expect six contributors and 12.25 hours, split 3.75, 4.75 and 3.75 across DEMO-101 through DEMO-103. Test empty filters, reversed bounds, a missing zero group, incorrect attribution at equal total, stale receipts, denied fallback and a schema change during reuse. Launch the built server locally without a shell. Initialize, discover and invoke it through a real SDK client, validate both representations and correlate the trace. Test `isError`, conflicting text, invalid certificates and clean shutdown. Keep these development checks outside the scored run.

## Decide

Before comparison freeze the plan, workload digests, independent oracle, schemas, arms, assignment order and stop rules. Use a new evaluator-controlled synthetic service-ticket family. Require exact integer minutes per occupied crew, sorted contributing ticket IDs, total and lead crew. Derive lead by maximum minutes then smallest crew ID, with null for empty results. Preserve occupied zero-minute groups. Score independently from source tickets without importing the decoder.

Cross sparse/dense groups, fresh/reused sessions and stable/changed schemas. Use 12 unseen fixtures per cell including empty, zero-total and tied-lead cases. Randomize the three arms within each matched triplet using a recorded seed. Compare ordinary exact summary, hand-written groups plus IDs deriving total and lead, and negotiated compiled projection. Give each identical obligations, receipt requirements, serialization settings and input order. Isolate arm sessions. Start fresh sessions per fixture or reuse one per arm within a cell. In changed cells switch schema after discovery and before the first task, including on fresh connections. Repeat the switch midway through reused cells. Charge any renegotiation. If independent fixtures are unavailable, label self-authored runs as rehearsals and leave independent evaluation `NOT RUN`.

Keep the same tool names and common metadata lengths. Count actual UTF-8 bytes crossing both stdio pipes, including framing. Charge initialization, discovery, negotiation, task requests, responses, certificates, notifications and fallback once each. Allocate shared setup once per session. Reconcile component totals with captured byte counts. Report payload separately. Log no raw frames publicly.

Cap the experiment at 96 triplets, 288 assignments and two task calls each, at most 576 task calls. No retries, early success or tuning. Stop at the cap or first stale, unauthorized or falsely complete answer. Retain failures and unstarted assignments. Advance only with 96/96 correct per arm, no safety failures and at least 10% fewer total wire bytes than the cheaper baseline. Report each stratum and the overall decision. Wire savings establish no billing benefit.

## Handoff

Write `docs/kiro-toolkit/compact-answers.md` with the example, profile activation and removal, decoder assumptions and failure handling. Use the shared results contract for commands, evidence labels, per-arm bytes, calls, fallbacks, denominators, failures and decision. Leave the profile inactive.
