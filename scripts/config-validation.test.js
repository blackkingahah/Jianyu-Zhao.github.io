import test from "node:test";
import assert from "node:assert/strict";
import { loadConfigs, validateConfigs } from "./config-validation.js";
import { parseConfig } from "../src/utils/parseConfig.js";

test("current configuration and asset references are valid", () => {
  assert.deepEqual(validateConfigs(loadConfigs()), []);
});
test("JSONC supports comments without corrupting strings", () => {
  const source = '{ // heading\n "url": "https://example.com/*keep*/", /* note */ "value": 1 }';
  assert.equal(parseConfig(source, "theme.jsonc", true).url, "https://example.com/*keep*/");
  assert.throws(() => parseConfig(source, "content.json"), /content.json:1:/);
  assert.throws(() => parseConfig('{"value":}', "broken.json"), /broken.json:1:/);
});
test("missing required fields report their file and location", () => {
  const config = loadConfigs();
  delete config["hero.json"].primaryLinks;
  assert.match(validateConfigs(config).join("\n"), /hero.json.*primaryLinks/);
});
test("duplicate publication IDs and unknown preview IDs are rejected", () => {
  const config = loadConfigs();
  config["publications.json"].push({ ...config["publications.json"][0] });
  config["publication-previews.json"]["unknown-paper"] = { template: "basic" };
  const errors = validateConfigs(config).join("\n");
  assert.match(errors, /duplicate ID/);
  assert.match(errors, /unknown-paper: no publication/);
});
test("publications without custom previews are valid", () => {
  const config = loadConfigs();
  config["publication-previews.json"] = {};
  assert.deepEqual(validateConfigs(config), []);
});
test("missing assets and invalid chart values are rejected", () => {
  const config = loadConfigs();
  const firstId = config["publications.json"][0].id;
  config["publication-previews.json"][firstId] = {
    template: "comparison",
    takeaway: "Takeaway",
    intro: "Intro",
    headline: "Method",
    method: "Details",
    figure: config["publications.json"][0].image,
    figureCaption: "Caption",
    steps: [{ title: "Step", text: "Description" }],
    highlight: "1st",
    highlightLabel: "Rank",
    highlightContext: "Context",
    resultTitle: "Results",
    resultNote: "Note",
    source: "https://example.com/paper",
    sourceLabel: "Table 1",
    footnote: "Footnote",
    rows: [{ label: "Bench", referenceLabel: "Base", reference: "0.80", value: "2" }],
  };
  const errors = validateConfigs(config, () => false).join("\n");
  assert.match(errors, /asset not found/);
  assert.match(errors, /rows\/0\/value/);
});
test("layout-specific fields and unknown keys are checked", () => {
  const config = loadConfigs();
  const firstId = config["publications.json"][0].id;
  config["publication-previews.json"][firstId] = {
    template: "budget",
    takeaway: "Takeaway",
    intro: "Intro",
    headline: "Method",
    method: "Details",
    figure: config["publications.json"][0].image,
    figureCaption: "Caption",
    steps: [{ title: "Step", text: "Description" }],
    highlight: "10%",
    highlightLabel: "Budget",
    highlightContext: "Context",
    resultTitle: "Results",
    resultNote: "Note",
    source: "https://example.com/paper",
    sourceLabel: "Table 1",
    footnote: "Footnote",
    rows: [{ label: "10%", value: "0.84", secondary: "0.89" }],
  };
  assert.match(validateConfigs(config).join("\n"), /ablationRows: required/);
  config["education.json"].enable = true;
  assert.match(validateConfigs(config).join("\n"), /additionalProperty.*enable/);
});

test("fixed templates support minimal basic, narrative and legacy layout configs", () => {
  const config = loadConfigs();
  const firstId = config["publications.json"][0].id;
  const original = config["publication-previews.json"][firstId];
  config["publication-previews.json"][firstId] = { template: "basic", abstractExpanded: true };
  assert.deepEqual(validateConfigs(config), []);
  config["publication-previews.json"][firstId] = {
    template: "narrative", takeaway: original.takeaway, intro: original.intro,
    headline: original.headline, method: original.method, figure: original.figure,
    figureCaption: original.figureCaption, steps: original.steps,
    blendFigureBackground: false, labels: { idea: "Research question" },
  };
  assert.deepEqual(validateConfigs(config), []);
  delete config["publication-previews.json"][firstId].figure;
  assert.match(validateConfigs(config).join("\n"), /figure: required for narrative/);
  config["publication-previews.json"][firstId] = { ...original, layout: original.template };
  delete config["publication-previews.json"][firstId].template;
  assert.deepEqual(validateConfigs(config), []);
});
