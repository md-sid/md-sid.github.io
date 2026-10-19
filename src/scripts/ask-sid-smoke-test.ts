let running = false;

export async function testAskSid() {
  if (!import.meta.env.DEV) {
    throw new Error("This test is available only during development.");
  }

  if (running) {
    console.log("AskSid test is already running.");
    return;
  }

  running = true;

  try {
    const { MLCEngine } = await import("@mlc-ai/web-llm");

    const engine = new MLCEngine({
      initProgressCallback: (progress) => {
        console.log("[AskSid loading]", progress.text);
      },
    });

    try {
      console.log("Loading the model. First use requires a download.");

      await engine.reload("Qwen2.5-0.5B-Instruct-q4f16_1-MLC");

      console.log("Model loaded. Generating a response…");
      const started = performance.now();

      const reply = await engine.chat.completions.create({
        messages: [
          {
            role: "system",
            content: [
              "You are AskSid, an AI guide to Siddat Nesar's portfolio.",
              "You are not Siddat himself.",
              "Answer warmly and briefly using only these facts:",
              "Siddat is a PhD student in Electrical Engineering",
              "at Montana State University.",
              "His research focuses on machine learning for precision",
              "agriculture and remote sensing.",
              "His projects include Potato Virus Y detection",
              "from UAV hyperspectral imagery and soil pH estimation",
              "from satellite data.",
              "If information is missing, say you do not know.",
            ].join(" "),
          },
          {
            role: "user",
            content: "Hi! What does Siddat research? Answer in two sentences.",
          },
        ],
        temperature: 0.2,
        max_tokens: 120,
      });

      const answer = reply.choices[0]?.message.content?.trim();

      if (!answer) {
        throw new Error("The model returned an empty response.");
      }

      console.log("ASKSID RESPONSE:\n" + answer);
      console.log(
        "Generation time:",
        ((performance.now() - started) / 1000).toFixed(1),
        "seconds",
      );
      console.log("RESULT: Model loaded and generated text successfully.");
    } finally {
      await engine.unload();
    }
  } catch (error) {
    console.error("RESULT: AskSid model test failed.", error);
  } finally {
    running = false;
  }
}