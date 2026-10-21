import { mkdir, readFile, writeFile } from "node:fs/promises";
import { extractPortfolioPages } from "./extract-portfolio-pages.mjs";

const source = new URL(
  "../dist/assistant-knowledge.json",
  import.meta.url,
);

const destinationDirectory = new URL(
  "../workers/ask-sid/src/data/",
  import.meta.url,
);

const destination = new URL(
  "portfolio.json",
  destinationDirectory,
);

async function syncKnowledge() {
  const raw = await readFile(source, "utf8");
  const data = JSON.parse(raw);

  if (!Array.isArray(data.entries) || data.entries.length === 0) {
    throw new Error("The portfolio knowledge file has no entries.");
  }

  const pageEntries = await extractPortfolioPages(
    new URL("../dist/", import.meta.url),
  );

  const allEntries = [...data.entries, ...pageEntries];
  const seenIds = new Set();

  const entries = allEntries.map((entry, index) => {
    if (!entry || typeof entry !== "object") {
      throw new Error(`Entry ${index + 1} is invalid.`);
    }

    for (const field of ["id", "title", "text", "url"]) {
      if (
        typeof entry[field] !== "string" ||
        entry[field].trim().length === 0
      ) {
        throw new Error(
          `Entry ${index + 1} has a missing or empty ${field}.`,
        );
      }
    }

    const id = entry.id.trim();

    if (seenIds.has(id)) {
      throw new Error(`Duplicate knowledge entry ID: ${id}`);
    }

    seenIds.add(id);

    return {
      id,
      title: entry.title.trim(),
      text: entry.text.trim(),
      url: entry.url.trim(),
    };
  });

  await mkdir(destinationDirectory, { recursive: true });

  await writeFile(
    destination,
    JSON.stringify({ schemaVersion: 1, entries }, null, 2) + "\n",
    "utf8",
  );

  console.log(`AskSid: exported ${entries.length} knowledge entries.`);
  console.log("Saved to workers/ask-sid/src/data/portfolio.json");
}

syncKnowledge().catch((error) => {
  console.error("AskSid knowledge export failed:", error.message);
  process.exitCode = 1;
});