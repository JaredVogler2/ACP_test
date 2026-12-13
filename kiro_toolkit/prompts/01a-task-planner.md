# 01a · Task Planner

Follow [the shared contract](../CONTRACT.md). Turn a request into a small, reviewable plan before selecting a tool. This is the first step in the finished workflow. Build a deterministic plan validator, a Kiro planning skill and a spec example. Kiro can propose a plan from language. The validator owns dependency and permission checks.

## Build

Implement the TypeScript library and `task-planner` command in `packages/kiro-toolkit/src/task-planner/`. Accept a versioned TaskPlan proposal through a bounded JSON input or a named example. Supply an inactive `SKILL.md` and spec templates for requirements, design and tasks. A plain Markdown checklist from the CLI is the fallback. No required Kiro account or speculative language-model parser.

1. Preserve each user goal, explicit non-goal and ambiguity. Assign stable requirement IDs. Link each to a source passage, acceptance predicate, dependency IDs, permitted evidence types, test IDs and a concrete definition of done. Generate EARS requirements where appropriate. Mark assumptions and unresolved conflicts for human review.
2. Bind allowed tool and reader identities, data scope, file allowlist, side effects and finite action limits to trusted operator input. The proposed plan can narrow these bounds. Reject attempts to expand them. Split read, edit, test and verification actions. Never execute plan text.
3. Produce a stable topological order and a list of ready, blocked and unresolved items. A cycle must give a short witness. A missing required check, duplicated ID or ambiguous scope blocks execution of affected work. Keep independent safe work visible. Persist canonical plan JSON and its digest under the private run root. Changing an acceptance rule or dependency creates a new revision and reopens all affected nodes.
4. Produce a routing request per ready item with its required fields, stable candidate tool IDs, scope, authority, snapshot and remaining budget. Later stages consume this exact contract. The planner never asserts completion or invokes tools. Document a manual review checkpoint for consequential actions.

Include these two examples and carry their IDs through Stage 06.

| Example | Ordered obligations |
|---|---|
| `inclusive-week` | R1 establish inclusive Dec 1 to 7, 2026 UTC and CC4 scope. R2 collect contributing job IDs, dependent on R1. R3 compute hours and R4 group by aircraft, both dependent on R2. R5 reconcile R3 and R4. |
| `fix-endpoint` | C1 reproduce exclusion of the final date in a disposable synthetic TypeScript project. C2 restrict a repair to the approved source. C3 test the endpoint and C4 test full grouping after C2. C5 verify the patched tree and unchanged tests after C3 and C4. |

## Test

~~~sh
npm run toolkit -- task-planner --help
npm run toolkit -- task-planner plan --example inclusive-week
npm run toolkit -- task-planner plan --example fix-endpoint
npm run toolkit:test -- task-planner
npm run toolkit:check
~~~

Reorder equivalent input records and require identical output. Assert the weekly plan exposes only R1 initially. When R2 changes, R3 through R5 must reopen. Reject an empty plan for a nonempty request. Test a dependency diamond, missing evidence type, cycle, dangling reference, duplicate ID, unspecified date range, conflicting requirements, role expansion, malicious text inside a fixture and an edit beyond the allowed path. Include an independent harmless item alongside a blocked one.

## Decide

Require exact agreement with both hand-written graphs, 100% traceability of mandatory requirements to checks, zero forbidden suggestions, deterministic replay and safe behavior on every invalid input. Unknown scope must produce a clarification or block. No efficiency result is inferred from plan size.

## Handoff

Write `docs/kiro-toolkit/task-planner.md` with a sample request, its reviewable plan, the emitted routing request, how to edit or reject a proposal and the skill's removal instructions. Record the two example digests. Stop before [01b Review Router](01b-review-router.md).
