# Where each tool belongs

The portable core is a TypeScript library with local commands. The Kiro-facing files are optional adapters. A hook observes an event, a skill explains how to do a task, a spec describes expected behavior, an MCP tool supplies data and an ACP client observes an agent turn. Keeping those roles separate makes the checks usable in other chat clients too.

## Planned adapters

| Component | First working interface | Optional Kiro integration | When unavailable |
|---|---|---|---|
| Task Planner | Validated plan and dependency graph | Planning skill plus spec templates | Review the generated checklist |
| Review Router | Read-only advice and bounded question | Restricted reviewer agent example | Show the question to the operator |
| Tool Name Coach | Offline catalog linter and selector | Steering file for catalog review | Use the existing approved catalog |
| Compact Answers | Decoder and isolated stdio MCP profile | Project MCP definition in a test workspace | Request the ordinary full summary |
| Work Notebook | Checkpoint, restore and lookup | Skill and compaction hooks | Explicit checkpoint before stopping and restore on resume |
| Requirement Pairs | Mapping, case generation and local tests | Kiro spec and testing skill | Run the hand-written and generated suites directly |
| Evidence Check | Trusted checks and deterministic renderer | Informational Stop hook | Inspect the CLI verdict before reporting completion |
| Run Scorecard | Reconciliation and local reporting | Passive ACP event adapter in the app | Use labeled synthetic observations |
| Final Answer | Offline workflow driver | One opt-in entry skill | Invoke the driver directly |

## Surface checklist

These are documented interfaces checked against the December 2026 reference material. No installed Kiro capability was exercised by authoring this series. Recheck the specific build and your organization's policy before installation.

- **Kiro Web.** Start by giving the agent a repository path. Project [skills](https://kiro.dev/docs/skills/) can be read from `.kiro/skills/` after an intentional installation. Project [agents](https://kiro.dev/docs/custom-agents/) can be used for delegation where supported. Web does not expose these as selectable primary agents. Use explicit notebook checkpoints and assume no compaction trigger or native Tool Search event. A new sandbox may lack the previous private state. Never reconstruct a trusted receipt from a chat summary.
- **IDE.** Use the editor's [spec workflow](https://kiro.dev/docs/specs/) and validated workspace files. IDE 1.4.121+ documents pre/post compaction triggers. Preserve the original project and test installation in a separate workspace. Compare a hand-written suite even if native property generation is available.
- **CLI.** For an approved V3 environment check the actual [hook triggers](https://kiro.dev/docs/hooks/types/) and schema. CLI 3.1+ documents PreCompact and PostCompact for V3. The compatibility fallback is always explicit save and restore. A Stop hook has no matcher. Exit 2 does not veto a final response. A JSON block decision can request another turn, so the audit template emits no such request. Never use a hook as the only check protecting an export.
- **MCP.** [Tool Search](https://kiro.dev/docs/mcp/tool-search/) can load tools on demand in supported IDE and CLI sessions. A loaded definition does not prove invocation. Keep a missing load signal unknown. Validate [MCP configuration](https://kiro.dev/docs/mcp/configuration/) per target. Never auto-enable a local server or add unrestricted trusted tools.
- **ACP.** Preserve [the app protocol contract](../docs/PROTOCOL_REFERENCE.md). Validate capabilities from the actual initialization response. Keep [V3 migration](https://kiro.dev/docs/cli/v3/acp-migration/) differences in the adapter. A subagent result, SDK event or tool card cannot certify correctness. Do not bank on access to a raw receipt or per-turn bill.

## Safe installation after implementation

1. Review the tool's generated operator guide, safety results, comparative decision, supported version and fallback.
2. Use Stage 06's preview to inspect exact destinations, allowlists, command arguments and hashes. Only install into a disposable workspace during this series. Skip unsupported components. Keep all execution permissions explicit.
3. Exercise the positive example and one failure example. Check that a fallback never widens access. Confirm disabling every optional component still allows baseline work.
4. Use the rollback manifest to remove only unchanged files created by this install. Preserve edited files. Verify the original workspace configuration and three MCP contracts.
5. Enabling real project adapters or spending credits requires a separate operator decision. Keep the [GovCloud authentication boundary](../docs/REQUIREMENTS_AND_SETUP.md) unchanged.

## Development model

For a coding session, a reasonable starting choice is **Claude Sonnet 5.5 with high effort and adaptive thinking**, if offered and approved. Otherwise use the available approved coding model with high effort where supported. This follows the [prior model guide](https://github.com/JaredVogler2/Agentic_research/blob/4291634e288564ac4b55350e651ed464b4ee8661/docs/research/kiro-evidence-lab/MODEL.md). It is a recommendation without a measured model comparison. Check [current availability](https://kiro.dev/docs/models/available-models/) and [effort settings](https://kiro.dev/docs/models/effort/). Do not change global defaults. A development session is distinct from a benchmark participant.
