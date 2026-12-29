import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { projects } from "../src/content.js";

const read = (file) => readFileSync("dist" + file + (file.endsWith("/") ? "index.html" : ""), "utf8");
const routes = ["/", ...projects.map((project) => "/work/" + project.id + "/")];
for (const route of [...routes, "/404.html"]) {
  test(route + " generates complete static markup with valid internal links", () => {
    const html = read(route);
    assert.doesNotMatch(html, /{{|undefined|NaN/);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), (match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, "Duplicate IDs");
    for (const [, target] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
      const [file, hash] = target.split("#");
      assert.ok(existsSync("dist" + (file || route)), target);
      if (hash) assert.ok(read(file || route).includes('id="' + hash + '"'), target);
    }
    if (route === "/404.html") return assert.match(html, /noindex/);
    const canonical = "https://jossychidi.tech" + route;
    assert.ok(html.includes('rel="canonical" href="' + canonical + '"'));
    assert.ok(read("/sitemap.xml").includes("<loc>" + canonical + "</loc>"));
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(data.url, canonical);
    const image = html.match(/property="og:image" content="https:\/\/jossychidi\.tech([^"]+)"/)[1];
    assert.ok(existsSync("dist" + image), image);
    assert.equal((html.match(/data-demo=/g) || []).length, route === "/" ? projects.length : 1);
  });
}

test("the public résumé remains available for both preview and download", () => {
  const pdf = "/assets/jossy-chidi-software-engineer-resume.pdf";
  assert.ok(read(pdf).startsWith("%PDF-"));
  assert.ok(read("/").includes('href="' + pdf + '" download'));
  assert.ok(read("/").includes('href="' + pdf + '" target="_blank"'));
});
