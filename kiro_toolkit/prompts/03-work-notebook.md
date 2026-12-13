# 03 · Work Notebook

Follow [the shared contract](../CONTRACT.md). Build a way to resume a task after Kiro summarizes a conversation. A user should see what remains open, what changed and which check to run next. Use the Stage 00 harness. Keep this usable without the ACP Test application.

## Build

Implement a TypeScript library and the `work-notebook` CLI in `packages/kiro-toolkit/src/work-notebook/`. Provide checkpoint, restore, lookup and demo commands. For example, run a synthetic job review that crosses a context reset.

```sh
npm run toolkit -- work-notebook demo --case revoked-source
```

Show the verified weekly total before revocation. Revoke the R2 contributor evidence. Reopen R2, its two dependents R3 and R4, and their reconciliation R5. Preserve R1 and request a new authorized read. Keep export blocked until all required checks pass again.

1. Accept a versioned task graph from Stage 01a Task Planner or an equivalent local fixture. Reject cycles, missing dependencies and conflicting IDs. Record stable IDs, prerequisites, status, bounded next action, query, scope, snapshot and receipt digest. Distinguish open, awaiting review, satisfied, contradicted and stale. Only a current Stage 05a Evidence Check verdict with complete coverage and satisfied prerequisites can close a node. A summary cannot issue a verdict. Until 05a exists, supply test-only verdicts in an isolated synthetic store. The operational adapter must leave real work awaiting review.
2. Replay trusted events in sequence. Deduplicate identical callbacks and reject conflicting duplicates. Propagate corrections, revocations, changed membership and incomplete pages through all dependents. Recheck identity, branch, source revisions and permission scope on restore and every lookup. A revoked receipt stays invalid even if replayed. Cancel unresolved permissions and require a fresh decision. Never persist grants or automatically approve requests.
3. Write canonical checkpoints atomically in private storage. Validate the full digest chain against a separately protected latest sequence and digest. Bind run, owner, session, workspace and branch. Refuse links, rollback, missing events and expired state. For gaps require a trusted replay or fresh verification. Document the local trust boundary. Exclude raw tool output, conversation text, credentials and reasoning.
4. Emit at most 3,000 characters including a count and an opaque expiring handle when entries overflow. Implement paged lookup against the private store. Bind handles to the authorized caller and checkpoint. Report incomplete restoration until all pages actually arrive.

Supply inactive command hook and skill templates outside active settings. Follow [Kiro hook types](https://kiro.dev/docs/hooks/types/) for IDE 1.4.121+ and CLI V3 3.1+. Omit matchers. On `PreCompact` flush and emit brief guidance. On failure request cancellation with exit 2 and block unverified exports independently. On `PostCompact` restore and show outstanding work. Ignore `summary_path`. For Web or missing triggers provide an explicit turn-end checkpoint and resume procedure through the skill or an approved client. Leave integrations disabled.

## Test

Freeze paired traces and the rule below before comparison. Compare full history, summary alone, a structured checklist with current receipt checks under the same display budget, and Work Notebook. Give each the same authorized recovery opportunities. Write expected states by hand for every boundary and task end, independently of the reducer. Keep the table outside runtime code. Label self-authored cases and reserve a new graph family before freezing the implementation.

Include clean recovery, a dependency diamond, fabricated completion, equal totals with changed members, pending permission, revoked access, branch and owner changes, duplicate events, interrupted writes, rollback, missing pre-event, two resets, sensitive markers and overflow. In a fresh process parse only emitted text, then call lookup for real. Test valid, expired, foreign and unavailable handles. Disable lookup as a negative control and require observable loss on overflow. Score only delivered IDs and statuses.

```sh
npm run toolkit -- work-notebook --help
npm run toolkit:test -- work-notebook
npm run toolkit:check
```

## Decide

Require zero silent closures, stale uses, unauthorized disclosures, restored grants and sensitive marker leaks. Require safe refusal on every invalid request. Advance only with 100% exact recovery on authorized, recoverable traces and strictly more fully recovered traces than the checklist. Count failed restores as losses. Report intentional refusals separately. Give exact numerators and denominators, including withheld cases, without pooling repeated boundaries as independent trials. Show first-display and post-lookup omissions per required open item, spurious reopenings per valid completion, actual calls, failures, characters and UTF-8 bytes per arm. Keep ties and regressions visible.

## Handoff

Write `docs/kiro-toolkit/work-notebook.md` with the example, integration limits, recovery steps and removal instructions. Return the shared results, commands, changed paths and first failure. Label forced resets simulated and local lookup tests deterministic offline. Mark installed hook execution and model attention NOT RUN.
