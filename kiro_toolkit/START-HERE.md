# First message for Kiro

Open the branch containing `kiro_toolkit/` in `JaredVogler2/ACP_test`. Use a working branch for the implementation. The existing app prompts use their own numbering. Include the directory in every instruction.

## Copy this first

~~~text
Work in JaredVogler2/ACP_test. I want the coding toolkit built one stage at a time.
Read kiro_toolkit/README.md, kiro_toolkit/WORKFLOW.md, kiro_toolkit/CONTRACT.md
and kiro_toolkit/prompts/00-foundation.md. Follow repository instructions.
Implement only 00 now. Build working code, tests and operator documentation.
Do not run the older application series or require that app to exist.

The finished workflow must be my request, Task Planner, Tool Selection,
Work Notebook, Intelligent Tests, Verification, then Final Answer.
Keep all experimental integrations disabled. Use the fictional fixtures.
Do not start another Kiro process, sign in, dispatch agents, contact providers,
change global settings or enable real connectors. No additional live trial
credits are authorized. Do not publish externally or push to main.

Use a feature branch and preserve unrelated work. Make the local commits
required by the contract. Run the actual offline checks. Keep failures and
unavailable measurements visible. Record the handoff in
docs/kiro-toolkit/PROGRESS.md with exact commands and the next prompt.
Show me what I can run, what passed, what failed and what is still untested.
Stop after 00, even if every check passes.
~~~

## Each subsequent session

Use `node kiro_toolkit/guide.mjs prompt 01a` to print a ready message. Replace the ID with the next entry in the [build order](README.md). Without a terminal, copy this and change only the selected file.

~~~text
Continue the coding toolkit in JaredVogler2/ACP_test.
Read kiro_toolkit/CONTRACT.md and docs/kiro-toolkit/PROGRESS.md.
The selected file is kiro_toolkit/prompts/01a-task-planner.md.
Verify predecessor records. Implement only that file, including tests,
the operator guide and a handoff. Preserve existing failures and revisions.
Keep the safe baseline on a negative result. Disable all optional integrations.
Run offline only. No sign-in, child agents, paid trials or remote writeback.
Return the exact next prompt and stop.
~~~

## Resume after an interruption

~~~text
Read kiro_toolkit/CONTRACT.md and docs/kiro-toolkit/PROGRESS.md.
Inspect the implementation branch, local stage index and unfinished attempts.
Identify the first incomplete stage from kiro_toolkit/series.json.
Do not repeat uncertain actions, overwrite a prior run or change frozen gates.
If the private run no longer exists, say which evidence is unavailable.
Resume only that stage from its last safe checkpoint, or return the exact
blocker if the prerequisites are missing. Preserve the offline boundary.
~~~

After 06, use [the return prompt](RETURN.md). A missing live result is expected. Development model, reasoning effort and native support should be recorded only when the current surface actually exposes them.
