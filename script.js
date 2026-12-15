// n8n chat trigger webhook (production URL). Requires the workflow to be published
// and the Chat Trigger to have "Make Chat Publicly Available" on, with allowed origins set.
const WEBHOOK_URL = "https://syed19.app.n8n.cloud/webhook/6ed99c11-580d-41a6-92fa-8a1812275621/chat";

const messages = document.getElementById("messages");
const form = document.getElementById("form");
const input = document.getElementById("input");
const sendBtn = document.getElementById("send");
const sessionId = crypto.randomUUID();

function addMessage(text, cls) {
  const div = document.createElement("div");
  div.className = "msg " + cls;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  input.value = "";
  sendBtn.disabled = true;
  const pending = addMessage("Thinking...", "bot");
  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sendMessage", sessionId, chatInput: text }),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    pending.textContent = data.output || data.text || "No response.";
  } catch (err) {
    pending.textContent = "Error: " + err.message;
    pending.classList.add("error");
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
});
