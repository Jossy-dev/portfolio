import { readFileSync } from "node:fs";
import { projects, jobs } from "./content.js";

export const origin = "https://jossychidi.tech";
const read = (name) => readFileSync(`src/partials/${name}.html`, "utf8");
export const route = (project) => `/work/${project.id}/`;
const icon = (id) => `<svg aria-hidden="true" class="icon"><use href="#i-${id}"/></svg>`;
const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join("");
const link = (url, label, name = label) =>
  `<a class="line" aria-label="${name}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon("out")}</a>`;
const fill = (template, values) => template.replace(/{{(\w+)}}/g, (_, key) => values[key] ?? icon(key));

function artwork(id) {
  if (id === "callstrix") {
    const ribbon = (phase, height) =>
      repeat(48, (i) => {
        const y = 202 + (i - 24) * 1.25;
        const h = height - i * 1.9;
        return `<path d="M-5 ${y} C140 ${y + phase},160 ${y - h},246 ${y} S360 ${y + h * 1.22},436 ${y} S546 ${y - h * 1.1},650 ${y - phase}"/>`;
      });
    return `<g class="ribbon">${ribbon(30, 124)}</g><g class="ribbon">${ribbon(-20, -37)}</g>`;
  }
  if (id === "virovanta") {
    return `<defs><radialGradient id="scan"><stop stop-color="#5be0ff" stop-opacity=".45"/><stop offset="1" stop-color="#417cff" stop-opacity="0"/></radialGradient></defs>
      <circle cx="320" cy="200" r="248" fill="url(#scan)"/>
      <g stroke="#9adfff" fill="none">${repeat(9, (i) => `<circle cx="320" cy="200" r="${50 + i * 24}" opacity="${0.5 - i * 0.05}"/>`)}
      ${repeat(100, (i) => `<path d="M320 50v${i % 5 ? 4 : 12}" transform="rotate(${i * 3.6} 320 200)" opacity=".65"/>`)}</g>
      <g class="sweep"><path d="M320 200V50A150 150 0 0 1 458 141Z" fill="#69cfff" opacity=".16"/><path d="M320 200 458 141" stroke="#9febff" stroke-width="2"/></g>
      <path d="M320 130 380 151V196Q378 238 320 269Q262 238 260 196V151Z" stroke="#cff4ff" fill="#142953" stroke-width="3"/>
      <path d="m294 195 18 18 35-36" fill="none" stroke="#93ffdd" stroke-linecap="round" stroke-linejoin="round" stroke-width="7"/>`;
  }
  return `<defs><linearGradient id="metal"><stop stop-color="#36312e"/><stop offset=".5" stop-color="#696260"/><stop offset=".51" stop-color="#151414"/><stop offset="1" stop-color="#443933"/></linearGradient></defs>
    ${repeat(
      3,
      (i) => `<g transform="translate(320 ${249 - i * 57})">
      <g class="disk" style="--i:${i}"><path d="M-128 0v24l128 62 128-62V0" fill="url(#metal)"/>
      <path d="M-128 0 0-62 128 0 0 62Z" fill="${i === 2 ? "#514b46" : "#ff6a28"}" stroke="#211712" stroke-width="2"/>
      <path d="m-98 0 98-47 98 47-98 47Z" fill="none" stroke="#ffa377" opacity=".6"/>
      <path d="m16 65 34-16m8-4 7-3" stroke="#ff803e" stroke-width="5"/>
      ${i === 2 ? '<path fill="#ff7638" d="M-40 0 0-20 40 0 0 20Z"/>' : ""}</g></g>`,
    )}`;
}

function demo(p) {
  const label = {
    callstrix: "Incoming call",
    virovanta: "sample.pdf",
    jostrix: "SET greeting hello",
  }[p.id];
  return `<div class="demo ${p.id}" data-demo="${p.id}">
    <div class="demo-head"><span><img src="/assets/${p.mark}" width="28" height="28" alt="">${p.name}</span>Simulation</div>
    <svg viewBox="0 0 640 400" class="machine" aria-hidden="true" preserveAspectRatio="${p.id === "callstrix" ? "none" : "xMidYMid slice"}">${artwork(p.id)}</svg>
    <p class="demo-caption" aria-hidden="true">${label}</p>
  </div>`;
}

function feature(p) {
  return `<article class="feature" id="${p.id}">
    ${demo(p)}
    <div class="copy"><p class="eyebrow">${p.category} · ${p.role}</p>
    <h3>${p.name}</h3><p>${p.summary}</p>
    <div class="actions"><a class="line" aria-label="${p.name} case study" href="${route(p)}">Case study ${icon("arrow")}</a>${link(p.url, "Live site", p.name + " live site")}</div></div>
  </article>`;
}

function study(p) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return fill(read("case"), {
    ...p,
    nextId: next.id,
    nextName: next.name,
    demo: demo(p),
    visit: link(p.url, "Visit " + p.name),
    flow: p.flow.map((step) => `<li>${step}</li>`).join(""),
    sections: p.sections.map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`).join(""),
  });
}

export function render(html, ctx) {
  const filename = ctx.filename.replaceAll("\\", "/");
  const p = projects.find((item) => filename.endsWith(route(item) + "index.html"));
  const missing = filename.endsWith("/404.html");
  const url = p ? origin + route(p) : origin + "/";
  const title = missing
    ? "Page not found | Jossy Chidi"
    : p
      ? `${p.name} — ${p.title} | Jossy Chidi`
      : "Jossy Chidi | Software Engineer in Calgary";
  const description =
    p?.summary ??
    "Jossy Chidi is a software engineer in Calgary, Canada. Engineering Lead at ViroVanta and builder of Callstrix and JoStrix. Explore projects in AI, cybersecurity and cloud infrastructure.";
  const person = {
    "@type": "Person",
    name: "Jossy Chidi",
    url: origin + "/",
    jobTitle: "Software Engineer",
    sameAs: ["https://github.com/Jossy-dev", "https://www.linkedin.com/in/jossy-chidi/"],
  };
  const schema = {
    "@context": "https://schema.org",
    url,
    description,
    ...(p
      ? {
          "@type": "Article",
          headline: p.title,
          author: person,
          about: { "@type": "SoftwareApplication", name: p.name, url: p.url },
        }
      : { "@type": "ProfilePage", mainEntity: person }),
  };
  const seo = missing
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${url}">
  ${p ? "" : '<link rel="preload" as="image" href="/assets/jossy-chidi-neutral-portrait.jpg" fetchpriority="high">'}
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="${p ? "article" : "website"}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin}/assets/link-preview.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Jossy Chidi. Software Engineer &amp; Product Builder, beside a sculpture drawn in lines">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
  const parts = {
    brand: `<a class="brand" href="/#top" aria-label="Jossy Chidi, home"><svg viewBox="0 0 64 48" aria-hidden="true"><path transform="translate(7 0) skewX(-10)" d="M10 4h14v24c0 10-5 15-15 15H2V32h6c4 0 5-1 5-5V14h-3zm41 0v11h-5a8.5 8.5 0 1 0 0 17h5v11h-6a19.5 19.5 0 1 1 0-39Z"/><circle cx="57" cy="38" r="5"/></svg></a>`,
    socials: person.sameAs
      .map(
        (url, i) =>
          `<a class="circle" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${i ? "LinkedIn" : "GitHub"}">${icon(i ? "linkedin" : "github")}</a>`,
      )
      .join(""),
  };
  const body = p
    ? fill(html, { case: study(p) })
    : fill(html, {
        portrait: fill(read("portrait"), {}),
        features: projects.map(feature).join(""),
        jobs: jobs
          .map(
            ([company, role, dates, text]) =>
              `<details class="job"><summary><strong>${company}</strong><span>${role}</span><small>${dates}</small></summary><p>${text}</p></details>`,
          )
          .join(""),
        ...parts,
      });
  const page = fill(read("page"), {
    title,
    description,
    seo,
    header: fill(read("header"), parts),
    body,
    footer: fill(read("footer"), parts),
  });
  return p || missing ? page : page.replaceAll('href="/#', 'href="#');
}
