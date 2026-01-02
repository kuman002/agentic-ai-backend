async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (!message) return;

  appendMessage(message, "user");
  input.value = "";

  appendMessage("Typing...", "bot", true);

  const response = await fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: message })
  });

  const data = await response.json();

  removeTyping();
  appendMessage(data.response, "bot");
}

function appendMessage(text, sender, typing=false) {
  const chatBox = document.getElementById("chat-box");
  const div = document.createElement("div");
  div.className = sender + "-message";
  div.innerHTML = `<span>${text}</span>`;
  if (typing) div.id = "typing";
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping() {
  const typing = document.getElementById("typing");
  if (typing) typing.remove();
}
