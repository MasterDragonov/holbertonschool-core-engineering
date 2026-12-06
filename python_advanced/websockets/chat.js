const statusEl = document.getElementById("status");
const messagesEl = document.getElementById("messages");
const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");

const socket = new WebSocket("ws://localhost:8000/ws");

function getTimestamp() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function appendMessage(text, type) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", type);

    const textSpan = document.createElement("span");
    textSpan.textContent = text;
    msgDiv.appendChild(textSpan);

    if (type !== "system") {
        const timeSpan = document.createElement("span");
        timeSpan.classList.add("timestamp");
        timeSpan.textContent = getTimestamp();
        msgDiv.appendChild(timeSpan);
    }

    messagesEl.appendChild(msgDiv);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

socket.onopen = () => {
    statusEl.textContent = "Connected";
    statusEl.classList.remove("disconnected");
    statusEl.classList.add("connected");
    appendMessage("Connected to WebSocket server", "system");
};

socket.onmessage = (event) => {
    appendMessage(event.data, "received");
};

socket.onclose = () => {
    statusEl.textContent = "Disconnected";
    statusEl.classList.remove("connected");
    statusEl.classList.add("disconnected");
    appendMessage("Connection lost", "system");
};

socket.onerror = () => {
    appendMessage("WebSocket error occurred", "system");
};

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = messageInput.value;

    if (message.trim() !== "" && socket.readyState === WebSocket.OPEN) {
        socket.send(message);
        appendMessage(message, "sent");
        messageInput.value = "";
    }
});
