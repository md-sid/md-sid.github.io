import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "cheerio";

async function findHtmlFiles(directory) {
  const files = [];

  for (const item of await readdir(directory, { withFileTypes: true })) {
    if (item.name.startsWith(".") || item.name.startsWith("_")) {
      continue;
    }

    const path = join(directory, item.name);

    if (item.isDirectory()) {
      files.push(...await findHtmlFiles(path));
    } else if (item.isFile() && item.name.endsWith(".html")) {
      files.push(path);
    }
  }

  return files.sort();
}

export async function extractPortfolioPages(distUrl) {
  const distDirectory = fileURLToPath(distUrl);
  const files = await findHtmlFiles(distDirectory);
  const entries = [];

  for (const file of files) {
    const relativePath = relative(distDirectory, file)
      .split(sep)
      .join("/");

    if (relativePath === "404.html") {
      continue;
    }

    const html = await readFile(file, "utf8");
    const $ = load(html);
    const main = $("main").first();

    // Skip redirects and other files without page content.
    if (!main.length || main.is("[data-asksid-exclude]")) {
      continue;
    }

    // Keep page content, excluding controls and assistant output.
    main.find([
      "script",
      "style",
      "noscript",
      "nav",
      "footer",
      "form",
      "button",
      "svg",
      "[hidden]",
      '[aria-hidden="true"]',
      "[data-asksid-exclude]",
      "#assistant",
    ].join(",")).remove();

    const title =
      main.find("h1").first().text().trim() ||
      $("title").text().trim() ||
      relativePath;

    // Add separators so adjacent blocks do not become joined words.
    main.find("br").replaceWith("\n");
    main.find(
      "h1,h2,h3,h4,h5,h6,p,li,dt,dd,figcaption,section,article,div,tr,td,th"
    ).append("\n");

    const text = main.text().replace(/\s+/g, " ").trim();

    if (!text) {
      continue;
    }

    const url = "/" + relativePath.replace(/(^|\/)index\.html$/, "$1");
    const words = text.split(" ");
    let passageNumber = 0;

    // Small overlapping passages preserve some context at boundaries.
    for (let start = 0; start < words.length; start += 220) {
      passageNumber += 1;

      const passage = words.slice(start, start + 250).join(" ");

      entries.push({
        id: `page:${url}:${passageNumber}`,
        title,
        text: `${title}\n${passage}`,
        url,
      });

      if (start + 250 >= words.length) {
        break;
      }
    }

    console.log(`AskSid: read ${url} (${passageNumber} passages)`);
  }

  if (entries.length === 0) {
    throw new Error("No portfolio page content was found in dist.");
  }

  return entries;
}