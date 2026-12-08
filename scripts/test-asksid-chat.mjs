async function ask(message, history = []) {
  const response = await fetch("http://127.0.0.1:8787/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
    signal: AbortSignal.timeout(90_000),
  });

  const result = await response.json();

  console.log("\nQUESTION:", message);
  console.log("HTTP STATUS:", response.status);
  console.log(JSON.stringify(result, null, 2));

  if (!response.ok || !result.ok) {
    throw new Error("Chat request failed.");
  }

  return result;
}

try {
  const firstQuestion = "Tell me about Siddat's LLM paper.";
  const first = await ask(firstQuestion);

  if (first.mode !== "ai" || !first.answer?.trim() || !first.sources?.length) {
    throw new Error("AI was unavailable; stop here and check the first result.");
  }

  const followUp = await ask("What was his contribution to it?", [
    { role: "user", content: firstQuestion },
    { role: "assistant", content: first.answer },
  ]);

  if (followUp.mode !== "ai" || !followUp.answer?.trim() || !followUp.sources?.length) {
    throw new Error("Expected a generated answer with sources for the follow-up.");
  }

  const unknown = await ask("What is Siddat's favorite movie?", [
    { role: "user", content: firstQuestion },
    { role: "assistant", content: first.answer },
  ]);
  if (unknown.mode !== "search" || unknown.sources?.length !== 0) {
    throw new Error("The unrelated question unexpectedly matched portfolio content.");
  }

  console.log("\nPASS: Generated answers and unknown-topic fallback. Review the answers for factual accuracy.");
} catch (error) {
  console.error("Chat test stopped:", error.message);
  process.exitCode = 1;
}