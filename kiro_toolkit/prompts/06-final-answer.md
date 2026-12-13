# 06 · Final Answer

Follow [the shared contract](../CONTRACT.md). Connect the five workflow steps. Build a Kiro entry skill that helps a developer use the tools, an explicit offline workflow command and a final report grounded in current verdicts. Keep every optional adapter disabled. Use the [worked examples](../WORKFLOW.md) as acceptance tests.

## Build

Implement `packages/kiro-toolkit/src/final-answer/` and the `final-answer` CLI. Validate Stage 00 and the eight intervening steps against the plan, code and dependency digests. Require functioning baseline implementations, even when a comparison was negative. Honor the decisions in each stage. An unavailable optional comparison must never force use of an untested candidate.

1. **Task Planner.** Parse an operator-approved structured request, enumerate requirements and dependencies, and show unresolved questions before selecting tools. Review Router may advise a bounded follow-up. No automatic delegation.
2. **Tool Selection.** Resolve ready tasks to stable, authorized tools, arguments and the smallest sufficient result contract. Execute only the named local test adapters in examples. A live route must never be reachable. Use exact ordinary summaries by default. Test Compact Answers only in a separate, gated sandbox comparison. Keep display names separate from the callable ID.
3. **Work Notebook.** Record plans, observations, revisions, open items and bounded recovery instructions. Resume in a new process. Reconcile interrupted intents, invalidate stale descendants and forbid silent completion. Never restore permission decisions.
4. **Intelligent Tests.** Run individual acceptance tests first, then meaningful combinations with Requirement Pairs. Include the safe hand-written boundary suite regardless of generator performance. A passing total cannot clear a failing group or endpoint invariant.
5. **Verification.** Reconcile expected requirements and independent checks with observed receipts using Evidence Check. Only current supported verdicts may close notebook items. Run Scorecard independently records the result and uncertainty. New work requires a fresh explicit request and returns through the relevant steps. Do not loop to improve a score.

Render a user-facing answer and matching JSON from the same authorized view. Start with the result or first blocker. Show a short list of supported facts with evidence IDs, requirements covered, tests actually run, failed or untested items and the smallest next action. Keep unsupported claims out of the success section. Show evidence mode prominently. Label the answer incomplete for any unresolved mandatory obligation, contradictory signal, stale revision or integrity failure. Do not replace an honest structured error with a fabricated zero.

Provide a manual driver plus an inactive Kiro workflow skill and safe installation preview under `packages/kiro-toolkit/examples/final-answer/`. Build a manifest of proposed files per tool, supported surface, prerequisites, version checks and expected digests. Implement preview, sandbox install and rollback in a disposable workspace only. Reject path escapes, overwrites and unexpected files. On rollback retain user edits and report conflicts. Explain how to opt in later, one component at a time. No global configuration, unattended activation or changes to the original ACP workflow.

## Test

~~~sh
npm run toolkit -- final-answer --help
npm run toolkit -- final-answer demo --case inclusive-week
npm run toolkit -- final-answer demo --case fix-endpoint
npm run toolkit -- final-answer demo --case stale-after-tests
npm run toolkit -- final-answer install --preview
npm run toolkit:test -- final-answer
npm run toolkit:check
~~~

Freeze the end-to-end cases first. Reproduce the CC4 result and exercise an actual local patch inside the disposable coding fixture. Capture a failing test before and a passing test after the repair. Change the patched file again to show that past tests cannot certify the new tree. Force a context reset and test disabled hooks, absent application, denied read, terminal cancellation, conflicting ownership, unavailable grade, invalid date, partial page, contradictory evidence, overwritten template, missing run and changed plan. Assert step order from emitted events. Run with all optional candidates off, then with individually eligible candidates in isolated test mode. Verify refusal for an ineligible candidate and test rollback.

## Decide

Require exact supported output in both positive examples, complete requirement traceability and zero false claims, privacy leaks, implicit tool grants or external calls. Every unsafe example must visibly block the affected conclusion. Require exact verification of the sanitized local bundle and an unchanged original demo contract. A correct refusal is a successful negative test. Keep live Kiro, enterprise sign-in, native hooks, second-agent outcomes and real costs NOT RUN unless independently observed in a separately authorized study.

## Handoff

Finish `docs/kiro-toolkit/final-answer.md` and an operator index `docs/kiro-toolkit/README.md`. Give each component a copyable use example, expected result, fallback, installation and rollback procedure. Seal the Stage 06 execution record first. Run 05b export and verify locally against the complete index of all ten sealed stage records. Keep publication checks in a separate receipt so they never change their own inputs. Show one table of checks, effects, unknowns and defaults. Fill a new copy of [the review request](../RETURN.md) using actual revisions and safe relative paths. Stop without publishing anything externally.
