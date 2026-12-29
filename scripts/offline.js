// Produce a local preview with relative asset URLs. Keep it outside the deployable build.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { projects } from "../src/content.js";

const pages = ["index.html", "404.html", ...projects.map((p) => "work/" + p.id + "/index.html")];
const read = (file) => readFileSync("dist/" + file, "utf8");
mkdirSync("offline", { recursive: true });
for (const page of pages) {
  const name = page.replace("work/", "").replace("/index.html", ".html");
  const html = read(page)
    .replace(
      /<script type="module" crossorigin src="(.*?)"><\/script>/,
      (_, src) => '<script defer src="../dist' + src + '"></script>',
    )
    .replace(
      /<link rel="stylesheet" crossorigin href="(.*?)">/,
      (_, src) => "<style>" + read(src).replaceAll("url(/assets/", "url(../dist/assets/") + "</style>",
    )
    .replace(/(href|src)="\/(assets\/[^"]+|icon-[^"]+|apple-touch-icon.png)"/g, '$1="../dist/$2"')
    .replaceAll('href="/#', 'href="index.html#')
    .replace(/href="\/work\/(\w+)\/"/g, 'href="$1.html"')
    .replace(/<link rel="manifest".+?>/, "");
  // File previews in Chromium can have opaque origins. Embed the local fonts.
  const withFonts = html.replace(
    /(?:href="|url\()\.\.\/dist\/assets\/([\w-]+\.woff2)/g,
    (match, file) =>
      match.replace(
        "../dist/assets/" + file,
        "data:font/woff2;base64," + readFileSync("dist/assets/" + file).toString("base64"),
      ),
  );
  writeFileSync("offline/" + name, withFonts);
}
