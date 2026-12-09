# Prompt 00 — Establish the environment and implementation plan

## Run this instruction

Implement Stage 00 of ACP Test in this repository. Read `prompt_build_series/BUILD_CONTRACT.md`, the root README, all four guides in `docs/`, `reference/SOURCES.md`, and any repository-specific agent instructions before making changes. This stage prepares the build; it does not claim that a live connection works.

## Objective

Determine what the actual environment can support and produce an implementable plan for a small browser app that controls the existing approved Kiro CLI over ACP and exercises real MCP tools.

The live user environment is AWS GovCloud with **Your organization → administrator-provided Start URL and identity-directory region → secure badge/SSO**. Preserve that workflow. Do not substitute personal accounts, API keys, or a custom credential collection form.

## Work to perform

1. Inspect the repository and preserve existing work. Record whether application code already exists. Adapt the plan to the current tree rather than blindly regenerating it.
2. Inspect the available development runtime: OS/architecture, Node/npm, installed dependencies, and any existing lockfile. Choose a supported approved Node LTS that satisfies the packages' actual engine requirements. If installation is unavailable, record the prerequisite and continue preparing the project.
3. Locate the approved Kiro executable without installing or upgrading it. When available, inspect `kiro-cli --version` and `kiro-cli acp --help`. Use `kiro-cli whoami` only to identify useful sign-in status; do not commit raw account, organization, or credential output.
4. Read the current official ACP and MCP SDK documentation. Record the selected stable package versions, Node engines, SDK entry points, and links in `docs/IMPLEMENTATION_PLAN.md`. The ACP SDK package version, wire protocol version, and Kiro harness version are separate values.
5. Record the supported Kiro launch strategy. The application default is `ACP_ENGINE=auto`, which means omitting the engine-selection flag. Use `v2` or `v3` only when the actual installed CLI accepts it. Never pass the literal value `auto` to a CLI flag that does not support it.
6. Check version-specific startup behavior, including automatic conversion of old agent configurations. Do not trigger a migration or change global settings to make the demonstration run. Prefer a supported arrangement that leaves existing user configuration untouched. If an environment prerequisite needs an administrator's normal migration decision, report it and leave live startup pending.
7. Specify a local application structure using React/Vite, a Node/TypeScript server, shared schemas, and a separate real stdio MCP package. Avoid unnecessary infrastructure and features outside the contract.
8. Define how the application will distinguish simulation, a direct real MCP check, and a real Kiro-to-MCP observation. Identify which evidence can be produced without organization access.

## Decisions to document

Create `docs/IMPLEMENTATION_PLAN.md` with:

- Product scope, component layout, selected dependencies, and the version verification date.
- Runtime/CLI findings, including `available`, `missing`, or `not checked`; never guess a version or sign-in state.
- A table of required operations and optional capabilities. Use the standard ACP lifecycle first; isolate version-specific extensions.
- The proposed browser/backend message envelope and backend-owned session mapping.
- A concrete local browser bootstrap and connection design. It must work with Host/Origin checks, same-origin traffic, and the contract's per-launch secret.
- The controlled `.runtime/workspace/` layout and the external location of the fixture and tool receipts.
- Application configuration names, distinguishing local setup hints from actual Kiro settings.
- Failure behavior for missing CLI, signed-out user, SSO expiry, unsupported features, malformed tool input, process exit, and cancellation.
- A short plan for Stage 07: host the agent process on an approved server; treat web SSO and Kiro authorization separately.

Create `docs/BUILD_PROGRESS.md` with a stage table for 00–07. Mark this stage and list remaining prerequisites. Create no invented approval or entitlement claims.

## Acceptance checks

- The plan contains enough information for Stage 01 to start without choosing an architecture again.
- The organization URL and region remain administrator-provided placeholders unless supplied locally by the user.
- Badge/SSO is delegated to the organization sign-in, and no code or instruction asks for a badge PIN or copied token.
- Any absent Kiro installation or organization access is accurately recorded; it does not prevent planning or later simulation work.
- The fixture contract and expected results have been read, and the planned MCP tools use the exact specified names.
- No cloud deployment, CLI upgrade, personal sign-in, or global configuration mutation occurred.

## Handoff

Report the architecture chosen, actual prerequisites found, any unverified live assumptions, and the next file: `01_scaffold_and_simulation.md`. Do not invent elapsed-time estimates or mark future checks complete.
