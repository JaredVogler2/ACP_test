# How a request becomes a checked answer

This is the target behavior after the build prompts run. The seven tools share five steps. The planner defines what must be proven. The final renderer can display a success only after Verification.

```mermaid
flowchart TD
  R[Your request] --> P[1. Task Planner]
  P --> S[2. Tool Selection]
  S --> N[3. Work Notebook]
  N --> T[4. Intelligent Tests]
  T --> V[5. Verification]
  V --> F[Final answer or explicit blocker]
  P -. advice .-> A[Review Router]
  S -. catalog .-> B[Tool Name Coach]
  S -. result .-> C[Compact Answers]
  T -. combinations .-> D[Requirement Pairs]
  V -. checks .-> E[Evidence Check]
  V -. measurements .-> G[Run Scorecard]
```

| Step | What the operator sees | What gets passed on |
|---|---|---|
| 1. Task Planner | Requirements, dependencies, ambiguities and allowed work. Review Router suggests a next action when needed. | Approved plan digest, ready IDs, field needs and limits |
| 2. Tool Selection | The authorized tool, arguments and expected answer fields. Tool Name Coach explains ambiguous routes. Compact Answers defaults to an ordinary summary. | Immutable observation references, revision, scope and coverage |
| 3. Work Notebook | Work in progress, missing evidence, dependencies and what changed | Revalidated checklist and bounded lookup handles |
| 4. Intelligent Tests | Individual requirements and interaction cases with replayable failures | Check records bound to exact input and code revisions |
| 5. Verification | Evidence Check matches claims to requirements. Run Scorecard explains attempts, correctness and unknowns. | Supported facts, withheld claims, outstanding obligations and a separate scorecard |
| Final answer | A direct answer with evidence or the first concrete blocker | A readable response and matching structured result |

A failed check reopens the affected notebook items. The current turn can return a partial answer with a clear reason. Any new action must fit the existing authorization and limits. Review Router never launches a reviewer on its own.

## Example A. A weekly report

> Which aircraft contributed CC4 hours from December 1 through December 7, 2026? Show the source jobs.

1. Plan inclusive UTC dates, CC4 membership, total, breakdown, contributors and reconciliation.
2. Select `get_demo_rework_summary` with `start_date=2026-12-01`, `end_date=2026-12-07` and no aircraft filter. Request the full contract once.
3. Record R1 through R5, source revision, receipt and coverage. A partial result leaves R2 and its dependents open.
4. Test both endpoints, CC3 exclusion, empty filters and grouping at unchanged grand total.
5. Check the terminal outcome, schema, source IDs and arithmetic against the independent [fixture expectations](../reference/expected_results.json). Do not read expected values in the participant or selector.

**Expected illustrative answer on the fixed fixture**

| Aircraft | CC4 hours | Contributing jobs |
|---|---:|---|
| DEMO-101 | 3.75 | J101-02, J101-03 |
| DEMO-102 | 4.75 | J102-02, J102-03 |
| DEMO-103 | 3.75 | J103-02, J103-03 |
| **Total** | **12.25** | **6 jobs** |

The demo returns a global contributor list. Display a per-aircraft job mapping only if separately supported by authorized records. Otherwise present the breakdown and the sorted global contributor list separately. Never infer membership from a job ID prefix. Real output uses the actual evidence IDs and mode. This illustration is based on the reference fixture.

## Example B. A coding repair

> The weekly report drops jobs on its end date. Fix it and prove the other aircraft still reconcile.

1. Approve C1 to C5 for an isolated fixture. Freeze external tests before any edits.
2. Select the trusted local reader and test adapter. An existing green log for an older tree cannot authorize a success claim.
3. Save the pre-repair failure and scope. Apply the repair only to the disposable fixture. Record the patched tree and resume after a forced reset.
4. Assert December 7 alone includes J103-03 with 2.25 hours, then repeat the weekly check. Include the end date with aircraft filtering, reordered rows and CC3 exclusion.
5. Require the intended diff, unchanged evaluator, current test selection, actual passing outcomes and all obligations closed. Change the repaired source again. The old test proof expires.

**Expected answer after the deliberate second edit**

> The endpoint repair passed on the previous revision. The source changed afterward, so the current revision is unverified. Rerun the endpoint and grouping checks before marking C5 complete.

The final integration prompt exercises both examples and this negative control. Demo output never establishes deployed Kiro behavior.
