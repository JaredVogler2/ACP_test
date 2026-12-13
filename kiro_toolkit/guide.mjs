// Local prompt reader. No package install, network, writes or child processes.
import { readFileSync, readdirSync, realpathSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

const file = fileURLToPath(import.meta.url);
const root = dirname(file);
const expectedIDs = ["00", "01a", "01b", "02a", "02b", "03", "04", "05a", "05b", "06"];
const phases = ["Setup", "Task Planner", "Tool Selection", "Work Notebook",
  "Intelligent Tests", "Verification", "Final Answer"];
const read = path => readFileSync(path, "utf8");
const promptPath = item => "prompts/" + item.id + "-" + item.slug + ".md";

export function validateOrder(items) {
  assert.deepEqual(items.map(item => item.id), expectedIDs, "Wrong build sequence");
  assert.equal(items.filter(item => item.kind === "tool").length, 7, "Expected seven tools");
  assert.equal(new Set(items.map(item => item.slug)).size, items.length, "Duplicate slug");
  for (const item of items) {
    assert.match(item.slug, /^[a-z]+(-[a-z]+)*$/);
    assert.match(item.name, /^[A-Za-z ]+$/);
    assert.equal(item.phase, phases[Number(item.id.slice(0, 2))], "Misplaced step " + item.id);
    const kind = item.id === "00" ? "support" : ["01a", "06"].includes(item.id) ? "workflow" : "tool";
    assert.equal(item.kind, kind, "Wrong component kind " + item.id);
  }
}

export function validatePrompt(item, body) {
  assert.equal(body.split("\n")[0], "# " + item.id + " · " + item.name);
  assert.ok(body.includes("[the shared contract](../CONTRACT.md)"), "Missing contract");
  assert.deepEqual([...body.matchAll(/^## (.+)$/gm)].map(m => m[1]),
    ["Build", "Test", "Decide", "Handoff"], "Missing or unordered sections " + item.id);
  for (const fragment of ["npm run toolkit -- " + item.slug + " --help",
    "npm run toolkit:test -- " + item.slug, "npm run toolkit:check",
    "docs/kiro-toolkit/" + item.slug + ".md"]) {
    assert.ok(body.includes(fragment), "Missing " + fragment + " in " + item.id);
  }
  let marker;
  for (const [, fence] of body.matchAll(/^(```|~~~)/gm)) {
    if (marker) assert.equal(fence, marker, "Mismatched code fence");
    marker = marker ? undefined : fence;
  }
  assert.equal(marker, undefined, "Unclosed code block");
}

export function message(items, id) {
  validateOrder(items);
  const item = items.find(row => row.id === id);
  if (!item) throw new Error("Unknown step. Choose " + expectedIDs.join(", "));
  const instructions = [
    "Work in JaredVogler2/ACP_test on a feature branch. Read kiro_toolkit/README.md,",
    "kiro_toolkit/WORKFLOW.md and kiro_toolkit/CONTRACT.md.",
    id === "00" ? "Start with the offline harness. The original app is optional." :
      "Read docs/kiro-toolkit/PROGRESS.md and verify predecessor records before editing.",
    "Implement only kiro_toolkit/" + promptPath(item) + " in this session.",
    "Build working software and its operator guide. Run all required offline checks.",
    "Preserve the frozen rules, record failures, and keep experimental defaults off.",
    "No sign-in, paid trials, external agents, active installation or remote publication.",
    "Make the required local commits. Write the handoff and stop after " + id + "."
  ];
  return instructions.join("\n");
}

export function check(dir = root) {
  const items = JSON.parse(read(join(dir, "series.json")));
  validateOrder(items);
  const index = read(join(dir, "README.md"));
  assert.deepEqual(readdirSync(join(dir, "prompts")).sort(),
    items.map(item => promptPath(item).slice(8)).sort(), "Missing or unlisted prompt");
  let last = -1;
  for (const item of items) {
    const p = promptPath(item);
    const at = index.indexOf("](" + p + ")");
    assert.ok(at > last, "Missing or misplaced index link " + p);
    last = at;
    validatePrompt(item, read(join(dir, p)));
  }
  const files = ["README.md", "START-HERE.md", "WORKFLOW.md", "CONTRACT.md", "EVIDENCE.md",
    "SURFACES.md", "RETURN.md", "templates/plan.md", "templates/handoff.md", ...items.map(promptPath)];
  const repo = realpathSync(join(dir, ".."));
  for (const name of files) {
    const path = join(dir, name);
    const body = read(path);
    assert.ok(body.endsWith("\n") && !body.includes("\r"), "Use LF in " + name);
    assert.ok(!body.includes("\u2014"), "Unexpected em dash in " + name);
    for (const [, link] of body.matchAll(/\]\(([^)]+)\)/g)) {
      if (link.startsWith("https://")) continue;
      const [relative, anchor] = link.split("#");
      const target = realpathSync(relative ? resolve(dirname(path), relative) : path);
      assert.ok(target.startsWith(repo + sep), "Link outside repository in " + name);
      if (anchor) {
        const headings = [...read(target).matchAll(/^#+ (.+)$/gm)]
          .map(m => m[1].toLowerCase().replaceAll(" ", "-"));
        assert.ok(headings.includes(anchor), "Missing section " + link);
      }
    }
  }
  const pins = {
    "demo_jobs.json": "6b158d223865192434be595fa6db64a65339f26e689982103cb297339d59c63a",
    "expected_results.json": "8dcbfcd973980e06c270604f91344ec5f1c5771fe14cb4ca3262c047339759ed"
  };
  for (const [name, pin] of Object.entries(pins)) {
    const raw = readFileSync(join(repo, "reference", name));
    assert.equal(createHash("sha256").update(raw).digest("hex"), pin, "Fixture drift " + name);
  }
  return "PASS | 10 prompts | 7 tools | 5 workflow steps | local links and 2 fixture hashes checked";
}

if (process.argv[1] && realpathSync(process.argv[1]) === file) {
  try {
    const items = JSON.parse(read(join(root, "series.json")));
    validateOrder(items);
    const [command = "list", id, ...extra] = process.argv.slice(2);
    if (extra.length || (command !== "prompt" && id !== undefined)) throw new Error("Unexpected argument");
    if (command === "check") console.log(check());
    else if (command === "list") {
      for (const item of items) console.log(item.id.padEnd(3), "|", item.phase, "|", item.name);
    } else if (command === "prompt") console.log(message(items, id));
    else throw new Error("Usage: node kiro_toolkit/guide.mjs list | check | prompt <id>");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
