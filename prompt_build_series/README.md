# How to run this build series

The prompts are intended for Kiro, Codex, or another coding agent working in this repository. They describe the application to build; they are not claims that the application has already been implemented or tested.

## First instruction to the coding agent

> Read `prompt_build_series/BUILD_CONTRACT.md` and `prompt_build_series/00_environment_and_plan.md`. Implement Prompt 00 in this repository. Follow any existing repository instructions. Record decisions and verification honestly. Then stop with a stage handoff.

For the next stage, substitute its file path. A new coding-agent conversation should read the build contract, `docs/BUILD_PROGRESS.md`, and the selected prompt before editing.

## Execution order

| Stage | Prompt | Result |
|---|---|---|
| 00 | [Environment and plan](00_environment_and_plan.md) | Actual prerequisites, compatibility decisions, implementation plan |
| 01 | [Scaffold and simulation](01_scaffold_and_simulation.md) | Working browser/server app and truthful simulated workflow |
| 02 | [Real demo MCP server](02_demo_mcp_server.md) | Three working tools, synthetic data, independent execution receipts |
| 03 | [Kiro ACP connection](03_kiro_acp_connection.md) | Live agent adapter using the approved CLI and organization sign-in |
| 04 | [Chat, tools, and approvals](04_chat_tools_and_permissions.md) | Usable interface and reliable interaction states |
| 05 | [Live MCP proof and configuration](05_live_mcp_proof_and_configuration.md) | Proven Kiro-to-MCP execution and operator-configured extra servers |
| 06 | [Validation and handoff](06_validation_and_handoff.md) | Focused verification, screenshots, startup instructions, known limitations |
| 07 | [Web deployment preparation](07_web_deployment_preparation.md) | Optional hosted profile and reviewable identity/deployment plan |

Stages 00–06 are the required local prototype. Stage 07 is an optional extension. Do not run dependent stages in parallel. Within a stage, independent UI, protocol, and documentation tasks can be delegated when their shared contract is agreed first.

## When organization access is unavailable

The coding agent should finish the code, simulation, direct MCP checks, and documentation it can verify. It must label live Kiro/GovCloud checks **NOT RUN**, with a reason and exact steps for the user to perform. It must not simulate a successful organization login or label simulated responses as live results.

The user completes badge/SSO through the official organization sign-in. The coding agent does not collect badge credentials or copy authentication state.

## Stage handoff

Each stage appends to `docs/BUILD_PROGRESS.md`:

- What changed and why.
- Files changed and commands actually run.
- Checks with **PASS**, **FAIL**, or **NOT RUN**, plus evidence.
- Runtime/SDK/CLI versions relevant to the stage.
- Outstanding prerequisites and the next prompt.

If a required check fails, fix that failure before proceeding. An unavailable live identity is a documented prerequisite, not permission to invent a successful run. Preserve existing work and use normal repository change controls.
