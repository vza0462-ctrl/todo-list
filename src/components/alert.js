export function alertMessage(message) {
    const msg = document.createElement("div");
    msg.textContent = message;
    msg.style.position = "fixed";
    msg.style.top = "20px";
    msg.style.right = "20px";
    msg.style.background = "#4CAF50";
    msg.style.color = "#fff";
    msg.style.padding = "10px 15px";
    msg.style.borderRadius = "6px";

    document.body.appendChild(msg);

    setTimeout(() => msg.remove(), 4000);
}