# Kiro coding toolkit

**Start with [the first message for Kiro](START-HERE.md).** Give it to a Kiro coding session with this repository open. It builds one step, runs its checks, records a handoff and stops. Continue with the next prompt in the table. You can review a result before authorizing more work.

This is a build series. The [guide](guide.mjs) works now. The TypeScript toolkit, example skills, hooks and operator manuals are deliverables for Kiro to build. The original [ACP Test app series](../prompt_build_series/README.md) stays separate. You can start from this prompt-only checkout or extend an existing implementation.

## Build in the same order you work

**Your request → Task Planner → Tool Selection → Work Notebook → Intelligent Tests → Verification → Final Answer**

There are seven tools, a planning step, a setup step and a final integration step. Each lettered step gets its own session. The scorecard reads measurements collected since setup. It never decides whether a statement is true.

| Step | Give Kiro this file | Outcome | Safe starting behavior |
|---|---|---|---|
| Setup | [00 · Offline foundation](prompts/00-foundation.md) | Local TypeScript harness, records, synthetic fixtures | All optional integrations off |
| 1. Task Planner | [01a · Task Planner](prompts/01a-task-planner.md) | Requirements, dependencies, approvals, acceptance checks | Clarify ambiguous scope |
| 1. Task Planner | [01b · Review Router](prompts/01b-review-router.md) | Suggest read, ask a reviewer or stop | Fixed advice, no dispatch |
| 2. Tool Selection | [02a · Tool Name Coach](prompts/02a-tool-name-coach.md) | Explain confusing names and select an authorized tool | Keep existing tool IDs |
| 2. Tool Selection | [02b · Compact Answers](prompts/02b-compact-answers.md) | Test whether smaller responses preserve every required field | One ordinary summary |
| 3. Work Notebook | [03 · Work Notebook](prompts/03-work-notebook.md) | Recover open tasks, evidence and dependencies after a reset | Explicit checklist and resume |
| 4. Intelligent Tests | [04 · Requirement Pairs](prompts/04-requirement-pairs.md) | Run individual checks and test interactions | Keep full-output boundary tests |
| 5. Verification | [05a · Evidence Check](prompts/05a-evidence-check.md) | Check receipts, source facts, patches and test claims | Withhold unsupported conclusions |
| 5. Verification | [05b · Run Scorecard](prompts/05b-run-scorecard.md) | Rebuild paired results, failed attempts and missing measurements | Read-only accounting |
| Final Answer | [06 · Final Answer](prompts/06-final-answer.md) | Connect the workflow, preview installation and verify rollback | Supported findings or an explicit blocker |

## Get a prompt or check the series

Use the links above without installing anything. Alternatively, from the repository root with Node 22 or later, print a short instruction for a single stage.

~~~sh
node kiro_toolkit/guide.mjs list
node kiro_toolkit/guide.mjs prompt 00
node kiro_toolkit/guide.mjs prompt 01a
node kiro_toolkit/guide.mjs check
node kiro_toolkit/checks/guide.test.mjs
~~~

The guide only reads local files. It does not invoke Kiro, install a tool or run a trial. The `npm run toolkit` commands inside the prompts become available during Stage 00.

## How to read results

An accurate answer, a verified tool call and an efficiency gain are three different outcomes. Evidence from the earlier lab is [summarized here](EVIDENCE.md). All seven tools get functional checks. Each optimization also faces the strongest relevant simpler alternative. A tie or negative comparison keeps that alternative. No test automatically enables a hook, new catalog, compact profile, memory policy or reviewer.

This series authorizes zero additional live trials. The Kiro session you choose to run for development can still consume your subscription. Nothing here demonstrates a reduction in Kiro credits.

| Reference | Use it for |
|---|---|
| [Two worked examples](WORKFLOW.md) | Follow a report and a coding fix through all five steps |
| [Shared contract](CONTRACT.md) | Scope, tests, evidence, gates and stop rules |
| [Kiro integration guide](SURFACES.md) | IDE, CLI, Web and non-Kiro alternatives |
| [Comparison plan](templates/plan.md) and [handoff](templates/handoff.md) | Freeze a measurement and resume after a session |
| [Return prompt](RETURN.md) | Ask another reviewer to check sanitized results |
