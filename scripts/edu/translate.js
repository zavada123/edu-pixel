#!/usr/bin/env node

/**
 * Puts the Ukrainian text into the editor. Run it again after an update from
 * upstream Piskel.
 *
 * - scripts/edu/uk.json: in the HTML templates every occurrence of a phrase,
 *   in src/js only a whole string literal ("Pen tool").
 * - scripts/edu/uk-html.json: in the HTML templates only a whole text node or
 *   a whole title, placeholder, data-initial-title or value attribute, with
 *   its spaces made single. This is safe for short words such as "Name".
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const phrases = Object.entries(require("./uk.json")).sort(
  (a, b) => b[0].length - a[0].length
);

const exact = require("./uk-html.json");
const ATTRIBUTES = /\b(title|placeholder|data-initial-title|value)="([^"]*)"/g;
const normal = (text) => text.replace(/\s+/g, " ").trim();

function translateExact(html) {
  const nodes = html.replace(/>([^<>]+)</g, (match, node) => {
    const ukrainian = exact[normal(node)];
    return ukrainian === undefined
      ? match
      : ">" + node.replace(node.trim(), ukrainian) + "<";
  });
  return nodes.replace(ATTRIBUTES, (match, name, value) => {
    const ukrainian = exact[normal(value)];
    return ukrainian === undefined ? match : name + '="' + ukrainian + '"';
  });
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "lib") {
        walk(fullPath, files);
      }
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

function translate(file, quote) {
  const before = fs.readFileSync(file, "utf-8");
  let text = before;
  for (const [english, ukrainian] of phrases) {
    text = quote
      ? text.split('"' + english + '"').join('"' + ukrainian + '"')
      : text.split(english).join(ukrainian);
  }
  if (!quote) {
    text = translateExact(text);
  }
  if (text !== before) {
    fs.writeFileSync(file, text);
    console.log(path.relative(ROOT, file));
  }
}

const src = path.join(ROOT, "src");
walk(path.join(src, "templates"))
  .filter((f) => f.endsWith(".html"))
  .forEach((f) => translate(f, false));
translate(path.join(src, "index.html"), false);
walk(path.join(src, "js"))
  .filter((f) => f.endsWith(".ts") && !f.includes(path.sep + "edu" + path.sep))
  .forEach((f) => translate(f, true));
