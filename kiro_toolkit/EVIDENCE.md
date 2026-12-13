# Evidence behind the seven toolkit prompts

These are proposed tools. The [lab-002 report](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/docs/research/kiro-evidence-lab/results/lab-002/report.md) records a synthetic offline study. The [frozen plans](https://github.com/JaredVogler2/Agentic_research/tree/4291634e288564ac4b55350e651ed464b4ee8661/docs/research/kiro-evidence-lab/plans) define the comparisons. **Reported** counts describe those workloads. **Audit** observations come from the independent lab-002 review at revision `4291634`. Its additional probes exercised local functions outside the registered sample. They expose possible errors without establishing that a released answer contained one.

Use the pinned [synthetic jobs](https://github.com/JaredVogler2/ACP_test/blob/fb6b0ed409d06ec8012edd5ab7af22f72bafbb6d/reference/demo_jobs.json) and [expected answers](https://github.com/JaredVogler2/ACP_test/blob/fb6b0ed409d06ec8012edd5ab7af22f72bafbb6d/reference/expected_results.json) for reproducible examples. Live Kiro, second-agent runs, provider charges and human review were **NOT RUN**.

## Evidence Check

**Reported, deterministic offline.** The [claim gate](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/claims.py#L218-L259) held all 14 invalid submissions. Checking receipt presence alone released eight. **Audit probes** still obtained warehouse exports with a changed contract or a missing process ID. Bind each receipt to trusted caller, process, session, turn, tool, normalized query and revision. Check the rendered answer independently. Reject any page after a terminal cursor, a case missed by the [oracle](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/oracle.py#L97-L112).

## Requirement Pairs

**Reported, deterministic offline.** At eight executions per program, paired checks caught four of four seeded interaction defects. Each control caught zero. **Audit** found that the [single-rule tests](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/specs.py#L92-L116) skipped grouping at endpoints and tested duplicate IDs within one page. Use the [spec fixture](https://github.com/JaredVogler2/Agentic_research/tree/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/spec_fixture) to check full outputs when the last occurrence crosses a page boundary and changes aircraft while preserving the total.

## Tool Name Coach

**Reported, deterministic offline.** Revised descriptions improved first correct dispatch from 3/6 to 6/6 in a lexical ranker. **Audit** found that renaming alone tied 6/6 with 423 versus 555 description bytes. A [routing probe](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/routing.py#L169-L202) accepted an off-catalog call with a cross-session receipt and a negative grade. Check catalog membership, session, turn, call ID and final grade separately.

## Work Notebook

**Reported, simulated.** The ledger and uncompacted control recovered 15/15 traces each. A bounded checklist recovered 9/15. **Audit** found shared logic between the ledger and its [reference state](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/compaction.py#L215-L219). A partial update left a previously satisfied obligation closed. Reopen affected claims and test what a reader can recover through the visible lookup.

## Review Router

**Reported, scripted.** Conditional review accepted 18/24 at 18 calls. One worker accepted 12/24 at six calls. **Audit** traced every gain to one family. Expanding when eligible, then delegating if expansion was unavailable, otherwise stopping matched all 48 [policy decisions](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/delegation.py#L80-L125). Use that simple rule as a control. Grade actual before and after artifacts so reviewer mistakes can lower acceptance.

## Compact Answers

**Reported, direct MCP.** Conditional expansion used 132,981 round-trip bytes against 69,901 for plain summaries on the original direct route. **Audit probes** found [early stopping](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/expansion.py#L330-L356) with two of four IDs and a successful fallback after handle revocation. Default to the plain summary. Require explicit coverage and fresh authorization on fallback. Measure payload and wire bytes separately.

## Run Scorecard

**Reported, scripted.** All eight task assignments passed. Task calls rose from four to six. Two controls sit outside that denominator. Every verification field in the [released rows](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/docs/research/kiro-evidence-lab/results/lab-002/assignments.jsonl) is null. **Audit probes** found that the [pilot grader](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/pilot.py#L329-L454) accepted cancelled replies and the [decision logic](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/benchmark/lab/pilot.py#L747-L806) could pass eight abstentions. Require terminal success and an absolute quality floor. Keep failed assignments, unknown verification and missing charges visible.

## Documented product interfaces

[Kiro Feature Specs](https://kiro.dev/docs/specs/feature-specs/), [Tool Search](https://kiro.dev/docs/mcp/tool-search/), [compaction](https://kiro.dev/docs/compaction/), [hook triggers](https://kiro.dev/docs/hooks/types/) and [subagents](https://kiro.dev/docs/custom-agents/subagents/) describe available integration points. Check surface and version before relying on an event. Follow [ACP initialization](https://agentclientprotocol.com/protocol/v1/initialization), [prompt turns](https://agentclientprotocol.com/protocol/v1/prompt-turn) and [Kiro V3 migration](https://kiro.dev/docs/cli/v3/acp-migration/) for negotiated capabilities and terminal responses. Use [MCP documentation](https://modelcontextprotocol.io/docs/getting-started/intro) and [Kiro MCP configuration](https://kiro.dev/docs/mcp/configuration/) for the tool connection. See the [local source register](../reference/SOURCES.md) for SDK and version notes.
