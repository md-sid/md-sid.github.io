import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "cheerio";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const siteOrigin = "https://md-sid.github.io";

async function listFiles(directory, prefix = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = prefix
      ? `${prefix}/${entry.name}`
      : entry.name;

    if (entry.isDirectory()) {
      files.push(
        ...(await listFiles(join(directory, entry.name), relativePath)),
      );
    } else if (entry.isFile()) {
      files.push(relativePath);
    }
  }

  return files;
}

function pageURL(file) {
  const path = file.replace(/(^|\/)index\.html$/, "$1");

  const encodedPath = path
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");

  return new URL(`/${encodedPath}`, siteOrigin);
}

async function main() {
  const files = new Set(await listFiles(dist));
  const htmlFiles = [...files].filter((file) => file.endsWith(".html"));

  if (!htmlFiles.length) {
    throw new Error("No built HTML found. Run npm run build first.");
  }

  const documents = new Map();

  async function getDocument(file) {
    if (!documents.has(file)) {
      const html = await readFile(join(dist, file), "utf8");
      documents.set(file, load(html));
    }

    return documents.get(file);
  }

  function resolveTarget(pathname) {
    const path = decodeURIComponent(pathname).replace(/^\/+/, "");
    const bare = path.replace(/\/+$/, "");

    const candidates = [
      path,
      bare ? `${bare}/index.html` : "index.html",
      `${bare}.html`,
    ];

    // Exact filename matching also catches capitalization mistakes
    // that can break links after hosting on GitHub Pages.
    return candidates.find((candidate) => files.has(candidate));
  }

  const problems = [];
  let checked = 0;

  for (const sourceFile of htmlFiles) {
    const $ = await getDocument(sourceFile);
    const baseURL = pageURL(sourceFile);

    const links = $("a[href]")
      .toArray()
      .map((element) => $(element).attr("href")?.trim())
      .filter(Boolean);

    for (const href of new Set(links)) {
      try {
        const targetURL = new URL(href, baseURL);

        // External websites, email links, and telephone links
        // are outside this check.
        if (
          !["http:", "https:"].includes(targetURL.protocol) ||
          targetURL.origin !== siteOrigin
        ) {
          continue;
        }

        checked++;

        const targetFile = resolveTarget(targetURL.pathname);

        if (!targetFile) {
          problems.push(
            `${sourceFile}: ${href} -> destination file not found`,
          );
          continue;
        }

        if (!targetURL.hash || !targetFile.endsWith(".html")) {
          continue;
        }

        // Text fragments are browser features, not element IDs.
        const fragment = decodeURIComponent(
          targetURL.hash.slice(1).split(":~:text=")[0],
        );

        if (!fragment || fragment.toLowerCase() === "top") {
          continue;
        }

        const targetDocument = await getDocument(targetFile);

        const hasAnchor = targetDocument("[id], a[name]")
          .toArray()
          .some((element) => {
            return (
              targetDocument(element).attr("id") === fragment ||
              targetDocument(element).attr("name") === fragment
            );
          });

        if (!hasAnchor) {
          problems.push(
            `${sourceFile}: ${href} -> section "${fragment}" not found`,
          );
        }
      } catch (error) {
        problems.push(
          `${sourceFile}: ${href} -> ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      }
    }
  }

  console.log(
    `Checked ${checked} internal links across ${htmlFiles.length} HTML pages.`,
  );

  if (problems.length) {
    console.error("\nLinks needing attention:\n");

    for (const problem of problems) {
      console.error(`- ${problem}`);
    }

    process.exitCode = 1;
  } else {
    console.log("PASS: All checked internal links and anchors resolve.");
  }
}

main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : String(error),
  );
  process.exitCode = 1;
});