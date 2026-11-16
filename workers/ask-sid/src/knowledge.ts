import portfolio from "./data/portfolio.json";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const stopWords = new Set(
  [
    "a an the and or to of in on at for from with about",
    "is are was were be been do does did has have had",
    "i me my you your he him his it its they their",
    "what which who when where how why can could would should",
    "please tell explain describe more some this that these those",
    "sid siddat nesar work",
  ].join(" ").split(/\s+/),
);

function terms(text: string): string[] {
  const normalized = text
    .toLowerCase()
    .replace(/\bllms?\b/g, "llm language models")
    .replace(/\brespiratory\b/g, "respiration")
    .replace(/\bpublications\b/g, "publication")
    .replace(/\bprojects\b/g, "project");

  return [...new Set(normalized.match(/[a-z0-9]+/g) ?? [])]
    .filter((word) => word.length > 1 && !stopWords.has(word));
}

const documents = portfolio.entries.map((entry) => ({
  entry,
  titleWords: new Set(terms(entry.title)),
  words: new Set(terms(`${entry.title} ${entry.text}`)),
}));

function scoreDocument(
  document: (typeof documents)[number],
  query: string[],
): number {
  return query.reduce((score, word) => {
    if (!document.words.has(word)) return score;

    const frequency = documents.filter((item) => item.words.has(word)).length;
    const weight = Math.log(1 + documents.length / (1 + frequency));

    return score + weight * (document.titleWords.has(word) ? 3 : 1);
  }, 0);
}

function isOverviewQuestion(message: string): boolean {
  const normalized = message
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const person = "(?:sid|siddat(?: nesar)?|md siddat(?: bin)? nesar|he)";

  const patterns = [
    new RegExp(`^(?:who is|whos) ${person}$`),

    /^(?:tell me|tell us|tell me more|what can you tell me) about (?:sid|siddat(?: nesar)?|him)$/,

    /^(?:introduce|describe) (?:sid|siddat(?: nesar)?|him)$/,

    /^(?:give me|show me) (?:a |an )?(?:brief )?(?:overview|introduction|bio|biography)(?: of| about| for)? (?:sid|siddat(?: nesar)?|him)$/,

    /^(?:what is|whats) (?:sids|siddats|siddat nesars|his) background$/,
  ];

  return patterns.some((pattern) => pattern.test(normalized));
}

function overviewEntries() {
  const counts = new Map<string, number>();

  return portfolio.entries
    .filter((entry) => {
      return entry.url === "/" || entry.url === "/about/";
    })
    .filter((entry) => {
      const count = counts.get(entry.url) ?? 0;

      // Keep context focused: at most two passages per page.
      if (count >= 2) return false;

      counts.set(entry.url, count + 1);
      return true;
    })
    .slice(0, 4);
}

export function retrieve(message: string, history: ChatMessage[]) {
  if (isOverviewQuestion(message)) {
    const overview = overviewEntries();

    if (overview.length > 0) {
      return overview;
    }
  }
  
  const currentTerms = terms(message);
  const previousQuestion = [...history]
    .reverse()
    .find((item) => item.role === "user")?.content ?? "";

  const previousTerms = terms(previousQuestion);

  const ranked = documents
    .map((document) => ({
      entry: document.entry,
      score:
        scoreDocument(document, currentTerms) +
        0.35 * scoreDocument(document, previousTerms),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  // Avoid filling every slot with passages from the same page.
  const perUrl = new Map<string, number>();

  return ranked.filter(({ entry }) => {
    const count = perUrl.get(entry.url) ?? 0;
    if (count >= 2) return false;
    perUrl.set(entry.url, count + 1);
    return true;
  }).slice(0, 5).map(({ entry }) => entry);
}