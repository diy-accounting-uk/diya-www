// SPDX-License-Identifier: LicenseRef-PolyForm-Internal-Use-1.0.0
// Copyright (C) 2006-2026 DIY Accounting Limited

import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { extname, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

const IDENTIFIER = "SPDX-License-Identifier: LicenseRef-PolyForm-Internal-Use-1.0.0";
const COPYRIGHT = "Copyright (C) 2006-2026 DIY Accounting Limited";
const LICENCE_NAME = "PolyForm Internal Use License 1.0.0";
const LICENCE_URL = "https://polyformproject.org/licenses/internal-use/1.0.0";

// Third-party files that keep their own notices.
const EXCLUDED_FILES = new Set([".mvn/wrapper/maven-wrapper.properties", "web/www.diyaccounting.co.uk/public/lib/cwr-1.25.0.js"]);

const lines = (prefix) => [`${prefix} ${IDENTIFIER}`, `${prefix} ${COPYRIGHT}`];
const eachWrapped = (open, close) => [`${open} ${IDENTIFIER} ${close}`, `${open} ${COPYRIGHT} ${close}`];
const block = ["/*", ` * ${IDENTIFIER}`, ` * ${COPYRIGHT}`, " */"];
const xml = [eachWrapped("<!--", "-->"), [`<!-- ${IDENTIFIER}`, `     ${COPYRIGHT} -->`]];

const FORMS = {
  ".java": [block],
  ".js": [lines("//"), eachWrapped("/*", "*/")],
  ".mjs": [lines("//")],
  ".cjs": [lines("//")],
  ".sh": [lines("#")],
  ".toml": [lines("#")],
  ".yml": [lines("#")],
  ".yaml": [lines("#")],
  ".properties": [lines("#")],
  ".css": [eachWrapped("/*", "*/")],
  ".html": xml,
  ".svg": xml,
  ".xml": xml,
  ".md": xml,
};

// The index of the first line the header may occupy, after whatever the format needs to stay first.
function skipIndex(content, extension) {
  let i = 0;
  if (content[0]?.startsWith("#!")) i = 1;
  if (/^<(\?xml|!doctype)\b/i.test(content[i] ?? "")) i += 1;
  if (extension === ".md" && content[0] === "---") {
    i = content.indexOf("---", 1) + 1;
    while (content[i] === "") i += 1;
  }
  return i;
}

function read(path) {
  return readFileSync(resolve(ROOT, path), "utf8");
}

describe("licence headers", () => {
  it("every comment-capable tracked file carries the PolyForm identifier and the copyright line", () => {
    const tracked = execFileSync("git", ["ls-files"], { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean);
    const offenders = tracked.filter((path) => {
      const forms = FORMS[extname(path)];
      if (!forms || EXCLUDED_FILES.has(path)) return false;
      const content = read(path).split(/\r?\n/);
      const start = skipIndex(content, extname(path));
      return !forms.some((form) => form.every((line, n) => content[start + n] === line));
    });

    expect(offenders).toEqual([]);
  });

  it("LICENSE, package.json and pom.xml declare the same licence", () => {
    expect(read("LICENSE").split(/\r?\n/)[0]).toBe(`# ${LICENCE_NAME}`);
    expect(JSON.parse(read("package.json")).license).toBe("SEE LICENSE IN LICENSE");
    const licences = read("pom.xml").match(/<licenses>[\s\S]*?<\/licenses>/)?.[0] ?? "";
    expect(licences.match(/<license>/g)).toHaveLength(1);
    expect(licences).toContain(`<name>${LICENCE_NAME}</name>`);
    expect(licences).toContain(`<url>${LICENCE_URL}</url>`);
  });
});
