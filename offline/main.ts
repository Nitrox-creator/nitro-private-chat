import { CreateMLCEngine, type ChatCompletionMessageParam } from "@mlc-ai/web-llm";

const MODEL_ID = "Llama-3.2-1B-Instruct-q4f16_1-MLC";
const STORAGE_KEY = "nitroai-offline-messages-v1";
type LocalMessage = { role: "user" | "assistant"; content: string };
type WebGPUProvider = { requestAdapter: () => Promise<unknown> };

const loadButton = document.querySelector<HTMLButtonElement>("#load-model")!;
const status = document.querySelector<HTMLParagraphElement>("#status")!;
const messagesElement = document.querySelector<HTMLElement>("#messages")!;
const form = document.querySelector<HTMLFormElement>("#chat-form")!;
const prompt = document.querySelector<HTMLTextAreaElement>("#prompt")!;
const sendButton = document.querySelector<HTMLButtonElement>("#send")!;

let engine: Awaited<ReturnType<typeof CreateMLCEngine>> | null = null;
let history: LocalMessage[] = [];

function renderMessage(message: LocalMessage) {
  const article = document.createElement("article");
  article.className = "message";
  const heading = document.createElement("strong");
  heading.textContent = message.role === "user" ? "Vous" : "Llama";
  const body = document.createElement("p");
  body.textContent = message.content;
  article.append(heading, body);
  messagesElement.append(article);
  return body;
}

function saveHistory() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as unknown;
  if (Array.isArray(saved)) {
    history = saved.filter(
      (message): message is LocalMessage =>
        message &&
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string",
    );
    for (const message of history) renderMessage(message);
  }
} catch {
  status.textContent =
    "L’historique local n’a pas pu être lu. Vous pouvez commencer une nouvelle conversation.";
}

loadButton.addEventListener("click", async () => {
  if (!window.isSecureContext) {
    status.textContent =
      "Cette page n’est pas dans un contexte sécurisé. Ne l’ouvrez pas en double-cliquant sur index.html : lancez le serveur indiqué dans README.txt, puis ouvrez http://localhost:8000.";
    return;
  }
  if (!("gpu" in navigator)) {
    status.textContent =
      "WebGPU n’est pas accessible. Chrome à jour ne suffit pas toujours : ouvrez cette page avec http://localhost:8000 et vérifiez que l’accélération graphique est activée dans Chrome (Paramètres > Système), puis redémarrez Chrome.";
    return;
  }
  loadButton.disabled = true;
  status.textContent = "Préparation du moteur local…";
  try {
    const gpu = Reflect.get(navigator, "gpu") as WebGPUProvider | undefined;
    const adapter = await gpu?.requestAdapter();
    if (!adapter) {
      status.textContent =
        "Chrome ne trouve pas de carte graphique compatible WebGPU. Activez l’accélération graphique dans Paramètres > Système, redémarrez Chrome et mettez à jour le pilote graphique.";
      return;
    }
    engine = await CreateMLCEngine(MODEL_ID, {
      initProgressCallback: (report) => {
        status.textContent = `${report.text} (${Math.round(report.progress * 100)} %)`;
      },
    });
    prompt.disabled = false;
    sendButton.disabled = false;
    status.textContent = "Llama est prêt. Vous pouvez discuter hors connexion.";
  } catch (error) {
    engine = null;
    status.textContent = `Chargement impossible : ${error instanceof Error ? error.message : String(error)}`;
  } finally {
    loadButton.disabled = false;
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const content = prompt.value.trim();
  if (!engine || !content) return;

  const userMessage: LocalMessage = { role: "user", content };
  const assistantMessage: LocalMessage = { role: "assistant", content: "" };
  history.push(userMessage, assistantMessage);
  renderMessage(userMessage);
  const answer = renderMessage(assistantMessage);
  prompt.value = "";
  prompt.disabled = true;
  sendButton.disabled = true;

  try {
    const messages: ChatCompletionMessageParam[] = [
      {
        role: "system",
        content: "Tu es NitroAI, un assistant utile. Réponds en français par défaut.",
      },
      ...history
        .slice(-20)
        .filter((message) => message.content)
        .map((message) => ({
          role: message.role,
          content: message.content,
        })),
    ];
    const stream = await engine.chat.completions.create({
      messages,
      stream: true,
      max_tokens: 1024,
    });
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta.content;
      if (typeof delta === "string") {
        assistantMessage.content += delta;
        answer.textContent = assistantMessage.content;
      }
    }
    saveHistory();
    status.textContent = "Réponse terminée. Vos messages restent sur cet appareil.";
  } catch (error) {
    status.textContent = `La génération a échoué : ${error instanceof Error ? error.message : String(error)}`;
    if (!assistantMessage.content) {
      history.pop();
      history.pop();
      messagesElement.removeChild(answer.parentElement!);
    } else {
      saveHistory();
    }
  } finally {
    prompt.disabled = false;
    sendButton.disabled = false;
    prompt.focus();
  }
});
