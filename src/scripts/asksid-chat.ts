export {};

type Source = {
  title: string;
  url: string;
};

type Turn = {
  question: string;
  answer: string;
  sources: Source[];
};

class ChatRateLimitError extends Error {}

function element<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Missing AskSid element: ${id}`);
  return found as T;
}

const launcher = element<HTMLButtonElement>("asksid-launcher");
const dialog = element<HTMLDialogElement>("asksid-dialog");
const closeButton = element<HTMLButtonElement>("asksid-close");
const clearButton = element<HTMLButtonElement>("asksid-clear");
const form = element<HTMLFormElement>("asksid-form");
const input = element<HTMLTextAreaElement>("asksid-input");
const sendButton = element<HTMLButtonElement>("asksid-send");
const messages = element<HTMLDivElement>("asksid-messages");
const log = element<HTMLDivElement>("asksid-log");
const welcome = element<HTMLDivElement>("asksid-welcome");
const statusLine = element<HTMLParagraphElement>("asksid-status");

const suggestions =
  dialog.querySelectorAll<HTMLButtonElement>("[data-question]");

const endpoint = dialog.dataset.endpoint ?? "";
const storageKey = "asksid-conversation-v1";

let activeRequest: AbortController | null = null;
let returnFocus: HTMLElement = launcher;
let restoreFocusOnClose = true;

function closeChat(restoreFocus = true) {
  if (!dialog.open) return;
  restoreFocusOnClose = restoreFocus;
  dialog.close();
}

function isInsideChat(event: Event) {
  const path = event.composedPath();
  return path.includes(dialog) || path.includes(launcher);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readSources(value: unknown): Source[] {
  if (!Array.isArray(value)) return [];

  return value.slice(0, 5).flatMap((item): Source[] => {
    if (
      !isRecord(item) ||
      typeof item.title !== "string" ||
      typeof item.url !== "string"
    ) {
      return [];
    }

    try {
      const url = new URL(item.url, window.location.origin);
      const local = url.origin === window.location.origin;

      if (
        url.protocol !== "https:" &&
        !(local && url.protocol === "http:")
      ) {
        return [];
      }

      return [{
        title: item.title.slice(0, 240),
        url: url.href,
      }];
    } catch {
      return [];
    }
  });
}

function restore(): Turn[] {
  try {
    const saved: unknown = JSON.parse(
      sessionStorage.getItem(storageKey) ?? "[]",
    );

    if (!Array.isArray(saved)) return [];

    return saved.slice(-10).flatMap((item): Turn[] => {
      if (
        !isRecord(item) ||
        typeof item.question !== "string" ||
        typeof item.answer !== "string" ||
        !item.question.trim() ||
        !item.answer.trim() ||
        item.question.length > 1000 ||
        item.answer.length > 10000
      ) {
        return [];
      }

      return [{
        question: item.question,
        answer: item.answer,
        sources: readSources(item.sources),
      }];
    });
  } catch {
    return [];
  }
}

let turns = restore();

function scrollToLatest() {
  messages.scrollTop = messages.scrollHeight;
}

function addMessage(
  role: "user" | "assistant",
  text: string,
  sources: Source[] = [],
) {
  const article = document.createElement("article");

  article.className = role === "user"
    ? "ml-8 rounded-2xl border border-accent/30 bg-accent/10 p-4"
    : "mr-3 rounded-2xl border border-line bg-page p-4";

  const label = document.createElement("p");
  label.className = "mb-2 text-xs font-semibold text-muted";
  label.textContent = role === "user" ? "You" : "AskSid";

  const body = document.createElement("p");
  body.className =
    "whitespace-pre-wrap break-words text-sm leading-6 text-ink";

  // Render responses as text, never executable HTML.
  body.textContent = role === "assistant" ? text.replace(/[ \t]*\u2014[ \t]*/g, " – ") : text;
  article.append(label, body);

  if (sources.length) {
    const heading = document.createElement("p");
    heading.className = "mb-2 mt-4 text-xs font-semibold text-muted";
    heading.textContent = "Related sources";

    const list = document.createElement("ul");
    list.className = "space-y-2";

    for (const source of sources) {
      const item = document.createElement("li");
      const link = document.createElement("a");

      link.className =
        "block break-words text-xs leading-5 text-accent underline underline-offset-4";
      link.textContent = source.title;
      link.href = source.url;

      if (new URL(source.url).origin !== window.location.origin) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      item.append(link);
      list.append(item);
    }

    article.append(heading, list);
  }

  log.append(article);
  scrollToLatest();
  return article;
}

function setBusy(busy: boolean) {
  input.readOnly = busy;
  input.disabled = !endpoint;
  sendButton.disabled = busy || !endpoint;
  sendButton.textContent = busy ? "Sending…" : "Send";

  form.setAttribute("aria-busy", String(busy));

  suggestions.forEach((button) => {
    button.disabled = busy || !endpoint;
  });
}

function openChat(trigger: HTMLElement = launcher) {
  returnFocus = trigger;
  restoreFocusOnClose = true;

  if (!dialog.open) dialog.show();

  launcher.setAttribute("aria-expanded", "true");
  scrollToLatest();

  if (
    window.matchMedia("(min-width: 640px)").matches &&
    endpoint
  ) {
    input.focus({ preventScroll: true });
  }
}

launcher.addEventListener("click", () => {
  if (dialog.open) {
    closeChat();
  } else {
    openChat();
  }
});
closeButton.addEventListener("click", () => closeChat());

// Dismiss without preventing the outside control's normal click or focus.
function dismissOutside(event: Event) {
  if (dialog.open && !isInsideChat(event)) closeChat(false);
}

document.addEventListener("pointerdown", dismissOutside, { capture: true });
document.addEventListener("click", dismissOutside);

// Scrolling the conversation (including new answers) must not close it.
document.addEventListener("scroll", dismissOutside, { capture: true, passive: true });
document.addEventListener("wheel", dismissOutside, { capture: true, passive: true });

document.addEventListener("keydown", (event) => {
  if (
    event.key !== "Escape" ||
    event.defaultPrevented ||
    event.isComposing ||
    !dialog.open
  ) {
    return;
  }

  event.preventDefault();
  closeChat();
});

dialog.addEventListener("close", () => {
  if (dialog.open) return;
  launcher.setAttribute("aria-expanded", "false");
  if (restoreFocusOnClose && !dialog.open) {
    returnFocus.focus({ preventScroll: true });
  }
});

// Keep existing navigation links to AskSid working.
document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  if (!(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>(
    'a[href="/#assistant"], a[href="#assistant"]',
  );

  if (link) {
    event.preventDefault();
    openChat(link);
  }
});

suggestions.forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.question ?? "";
    input.focus({ preventScroll: true });
  });
});

clearButton.addEventListener("click", () => {
  const pending = activeRequest;
  activeRequest = null;
  pending?.abort();

  turns = [];

  try {
    sessionStorage.removeItem(storageKey);
  } catch {
    // Chat still works when browser storage is unavailable.
  }

  log.replaceChildren();
  welcome.hidden = false;
  form.reset();
  setBusy(false);

  statusLine.textContent = endpoint
    ? "Conversation cleared."
    : "Chat is currently unavailable.";

  if (endpoint) input.focus({ preventScroll: true });
});

input.addEventListener("keydown", (event) => {
  if (
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.isComposing
  ) {
    event.preventDefault();
    form.requestSubmit();
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const question = input.value.trim();

  if (
    activeRequest ||
    !endpoint ||
    !question ||
    !form.reportValidity()
  ) {
    return;
  }

  // Send at most three previous question-and-answer pairs.
  const recent = turns.slice(-3);

  const size = (items: Turn[]) =>
    question.length +
    items.reduce(
      (total, turn) =>
        total +
        turn.question.length +
        Math.min(turn.answer.length, 2400),
      0,
    );

  while (recent.length && size(recent) > 9000) {
    recent.shift();
  }

  const history = recent.flatMap((turn) => [
    { role: "user", content: turn.question },
    {
      role: "assistant",
      content: turn.answer.slice(0, 2400),
    },
  ]);

  const controller = new AbortController();
  activeRequest = controller;

  const timeout = window.setTimeout(
    () => controller.abort(),
    60_000,
  );

  welcome.hidden = true;
  const pendingMessage = addMessage("user", question);

  input.value = "";
  setBusy(true);
  statusLine.textContent = "Looking through the portfolio…";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question, history }),
      signal: controller.signal,
    });

    if (response.status === 429) {
      throw new ChatRateLimitError();
    }

    const result: unknown = await response.json();

    // Ignore a response if the conversation was cleared.
    if (activeRequest !== controller) return;

    if (
      !response.ok ||
      !isRecord(result) ||
      result.ok !== true ||
      typeof result.answer !== "string" ||
      !result.answer.trim()
    ) {
      throw new Error("Invalid chat response.");
    }

    const turn: Turn = {
      question,
      answer: result.answer.trim(),
      sources: readSources(result.sources),
    };

    turns = [...turns, turn].slice(-10);

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(turns));
    } catch {
      // Chat still works in memory.
    }

    addMessage("assistant", turn.answer, turn.sources);

    statusLine.textContent =
      result.mode === "search"
        ? "Portfolio search response."
        : "";
  } catch (error) {
    if (activeRequest !== controller) return;

    pendingMessage.remove();
    input.value = question;
    welcome.hidden = turns.length > 0;

    statusLine.textContent =
      error instanceof ChatRateLimitError
        ? "A few too many messages just now. Please wait about a minute, then send your question again."
        : "Couldn't get an answer. Your question is still here. Please try again.";
  } finally {
    window.clearTimeout(timeout);

    if (activeRequest === controller) {
      activeRequest = null;
      setBusy(false);

      if (
        dialog.open &&
        window.matchMedia("(min-width: 640px)").matches &&
        form.contains(document.activeElement)
      ) {
        input.focus({ preventScroll: true });
      }
    }
  }
});

for (const turn of turns) {
  addMessage("user", turn.question);
  addMessage("assistant", turn.answer, turn.sources);
}

welcome.hidden = turns.length > 0;
launcher.hidden = false;
setBusy(false);

if (!endpoint) {
  statusLine.textContent =
    "Chat is currently unavailable. You can use the links below.";
}

if (window.location.hash === "#assistant") {
  openChat();
}
