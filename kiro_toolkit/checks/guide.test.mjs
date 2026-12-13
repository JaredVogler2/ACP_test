import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, cpSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { check, message, validateOrder, validatePrompt } from "../guide.mjs";

const repo = fileURLToPath(new URL("../../", import.meta.url));
const json = name => JSON.parse(readFileSync(join(repo, name), "utf8"));
const series = json("kiro_toolkit/series.json");

test("the series follows the five-step workflow and all local links resolve", () => {
  assert.match(check(), /^PASS/);
  assert.deepEqual(series.filter(s => s.kind === "tool").map(s => s.slug),
    ["review-router", "tool-name-coach", "compact-answers", "work-notebook",
      "requirement-pairs", "evidence-check", "run-scorecard"]);
});

test("each generated instruction selects exactly one stage and stops", () => {
  for (const item of series) {
    const text = message(series, item.id);
    assert.equal(text.match(/kiro_toolkit\/prompts\//g).length, 1);
    assert.ok(text.includes(item.id + "-" + item.slug + ".md"));
    assert.ok(text.includes("stop after " + item.id + "."));
    assert.equal(text.includes("PROGRESS.md"), item.id !== "00");
    assert.match(text, /No sign-in, paid trials/);
  }
});

test("reject omitted, arbitrary and ambiguous IDs", () => {
  for (const id of [undefined, "01", "../00", "05", "06\nnext", "all"]) {
    assert.throws(() => message(series, id), /Unknown step/);
  }
});

test("a skipped or reordered step and a mislabeled tool fail validation", () => {
  assert.throws(() => validateOrder(series.slice(1)));
  assert.throws(() => validateOrder([...series].reverse()));
  const changed = structuredClone(series);
  changed[3].phase = "Verification";
  assert.throws(() => validateOrder(changed));
  changed[3] = { ...series[3], kind: "workflow" };
  assert.throws(() => validateOrder(changed));
});

test("a prompt cannot pass without its decision, test command and handoff", () => {
  const item = series.at(-1);
  const md = readFileSync(join(repo, "kiro_toolkit/prompts/06-final-answer.md"), "utf8");
  for (const text of ["## Decide", "npm run toolkit:test -- final-answer", "## Handoff"]) {
    assert.throws(() => validatePrompt(item, md.replace(text, "")));
  }
});

test("a broken local link and changed synthetic bytes fail independently", t => {
  const scratch = mkdtempSync(join(tmpdir(), "guide-check-"));
  t.after(() => rmSync(scratch, {recursive: true, force: true}));
  for (const part of ["kiro_toolkit", "reference", "docs", "prompt_build_series"]) {
    cpSync(join(repo, part), join(scratch, part), {recursive: true});
  }
  const dir = join(scratch, "kiro_toolkit");
  const path = join(dir, "RETURN.md");
  const saved = readFileSync(path, "utf8");
  writeFileSync(path, saved + "[broken](missing.md)\n");
  assert.throws(() => check(dir), /ENOENT/);
  writeFileSync(path, saved);
  writeFileSync(join(scratch, "reference/demo_jobs.json"), "{}\n");
  assert.throws(() => check(dir), /Fixture drift/);
});

test("recalculate weekly and other fixed example answers independently", () => {
  const {jobs} = json("reference/demo_jobs.json");
  const {summaryCases} = json("reference/expected_results.json");
  assert.equal(summaryCases.length, 5);
  for (const {arguments: query, expected} of summaryCases) {
    const rows = jobs.filter(j => j.charge_code === "CC4" &&
      (!query.aircraft_id || query.aircraft_id === j.aircraft_id) &&
      (!query.start_date || j.work_date >= query.start_date) &&
      (!query.end_date || j.work_date <= query.end_date));
    const total = records => records.reduce((n, job) => n + job.actual_hours * 4, 0) / 4;
    const groups = [...new Set(rows.map(j => j.aircraft_id))].sort();
    assert.deepEqual({
      job_count: rows.length, total_actual_hours: total(rows),
      source_job_ids: rows.map(j => j.job_id).sort(),
      by_aircraft: groups.map(aircraft_id => {
        const selected = rows.filter(j => j.aircraft_id === aircraft_id);
        return {aircraft_id, job_count: selected.length, total_actual_hours: total(selected)};
      })
    }, expected);
  }
});
