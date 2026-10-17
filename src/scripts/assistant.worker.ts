import {
  env,
  pipeline,
  type FeatureExtractionPipeline,
} from "@huggingface/transformers";

import type { KnowledgeEntry } from "../data/assistant";

export interface AssistantMatch extends KnowledgeEntry {
  score: number;
}

export type AssistantMessage =
  | { type: "status"; message: string }
  | { type: "result"; matches: AssistantMatch[] }
  | { type: "error"; message: string };

interface SearchIndex {
  extractor: FeatureExtractionPipeline;
  entries: KnowledgeEntry[];
  vectors: number[][];
}

env.allowLocalModels = false;

if (env.backends.onnx.wasm) {
  env.backends.onnx.wasm.numThreads = 1;
}

let indexPromise: Promise<SearchIndex> | null = null;

function status(message: string) {
  self.postMessage({ type: "status", message });
}

async function buildIndex(): Promise<SearchIndex> {
  status("Loading portfolio content…");

  const response = await fetch("/assistant-knowledge.json");

  if (!response.ok) {
    throw new Error("Knowledge file could not be loaded.");
  }

  const data = await response.json();

  if (!Array.isArray(data.entries) || data.entries.length === 0) {
    throw new Error("Knowledge file is empty or invalid.");
  }

  const entries: KnowledgeEntry[] = data.entries;

  status("Loading AI model. First use may take a little while…");

  const extractor = await pipeline(
    "feature-extraction",
    "Xenova/all-MiniLM-L6-v2",
    {
      device: "wasm",
      dtype: "q8",
    },
  );

  status("Preparing portfolio search…");

  const output = await extractor(
    entries.map((entry) => entry.text),
    {
      pooling: "mean",
      normalize: true,
    },
  );

  return {
    extractor,
    entries,
    vectors: output.tolist() as number[][],
  };
}

self.onmessage = async (
  event: MessageEvent<{ question: string }>,
) => {
  try {
    const question = event.data.question.trim().slice(0, 300);

    if (!question) return;

    indexPromise ??= buildIndex().catch((error) => {
      indexPromise = null;
      throw error;
    });

    const index = await indexPromise;

    status("Finding relevant portfolio information…");

    const output = await index.extractor(question, {
      pooling: "mean",
      normalize: true,
    });

    const query = (output.tolist() as number[][])[0];

    const matches: AssistantMatch[] = index.entries
      .map((entry, row) => ({
        ...entry,
        score: index.vectors[row].reduce(
          (sum, value, column) =>
            sum + value * query[column],
          0,
        ),
      }))
      .filter((match) => match.score >= 0.3)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    self.postMessage({ type: "result", matches });
  } catch (error) {
    console.error("Portfolio assistant:", error);

    self.postMessage({
      type: "error",
      message:
        "The assistant could not load. Check your connection and try again.",
    });
  }
};