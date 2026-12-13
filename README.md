# ACP Test for Kiro, GovCloud and MCP

A staged build prompt series for a small application that controls the Kiro agent through **Agent Client Protocol (ACP)** and lets that agent call **Model Context Protocol (MCP)** tools.

**This repository currently contains the build instructions and reference fixtures. The application is to be implemented by running the prompts in order.**

## Build the Kiro coding toolkit

For the five-step coding workflow, start with [the message to give Kiro](kiro_toolkit/START-HERE.md) or browse [all seven tools and their build prompts](kiro_toolkit/README.md). This separate series works from the prompt-only checkout. It covers task planning, tool selection, a work notebook, intelligent tests and verification before the final answer. Each stage stops for review. Experimental integrations stay off.

## Start the original ACP browser application

1. Open this repository in your coding environment.
2. Read [the prompt runner instructions](prompt_build_series/README.md).
3. Run [Prompt 00](prompt_build_series/00_environment_and_plan.md), then Prompts 01–06 in order.
4. Use [Prompt 07](prompt_build_series/07_web_deployment_preparation.md) when you are ready to prepare a hosted web version.

Give the coding agent each prompt by file path. Each stage must read the shared [build contract](prompt_build_series/BUILD_CONTRACT.md), implement its deliverables, perform its checks, and update the handoff before the next stage starts.

## What the series builds

- A simple browser interface with chat, live progress, tool activity, approval controls, and a Stop button.
- A local backend that starts the existing approved Kiro CLI and speaks ACP.
- A real MCP server with three read-only tools over fictional aircraft/job data.
- An explicit simulation mode for development without a Kiro installation or organization access.
- Evidence that distinguishes a simulated tool event, a direct MCP test, and a real Kiro-to-MCP call.
- Setup, troubleshooting, validation, and an optional hosted deployment profile.

## Your organization sign-in

The intended live environment is **AWS GovCloud**, using **Your organization**, the administrator-provided **organization Start URL and identity-directory region**, and the existing **secure badge / SSO** flow.

The application uses the official Kiro authentication flow. It does not ask for badge PINs, passwords, AWS access keys, or copied Kiro tokens. Signing into a hosted web application and authorizing its Kiro agent are separate integration requirements.

The first stage checks the installed, approved Kiro version. The series does not require an unapproved CLI upgrade or assume that a particular harness or extension is available.

## Local and web deployment

Stages 00–06 establish the simplest proof: **local browser → local application backend → Kiro CLI → MCP server**.

The same kind of application can be hosted: a browser connects to an approved server/container that runs the backend and Kiro CLI. End users then do not need Kiro CLI on their own machines. Prompt 07 prepares that architecture and its identity requirements; it does not provision or publish cloud resources automatically.

## Guides

| Document | Purpose |
|---|---|
| [Build contract](prompt_build_series/BUILD_CONTRACT.md) | Scope, invariants, data, configuration, and completion rules |
| [Requirements and setup](docs/REQUIREMENTS_AND_SETUP.md) | Approved CLI, Node, organization URL/region, badge/SSO, and local startup |
| [Architecture](docs/ARCHITECTURE.md) | Browser, backend, Kiro, workspace, and MCP responsibilities |
| [Protocol reference](docs/PROTOCOL_REFERENCE.md) | ACP lifecycle, capabilities, permissions, and version differences |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | Authentication, processes, streaming, tools, and hosted sessions |
| [Sources](reference/SOURCES.md) | Official documentation and date checked |
| [Synthetic fixtures](reference/demo_jobs.json) | Reproducible demonstration data |
| [Expected results](reference/expected_results.json) | Independent numeric checks for MCP output |

## Scope

This is a single-user integration experiment, with synthetic data and a small UI. Shared production operation, actual work data, enterprise-wide governance, and deployed cloud infrastructure require the separate decisions documented in Prompt 07.

Research checked: **December 9, 2026**. Prompt 00 rechecks the actual installed CLI and current SDK documentation before implementation.
