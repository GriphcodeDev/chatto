const proto = location.protocol === "https:" ? "wss" : "ws";
const ws = new WebSocket(`${proto}://${location.host}/ws`);
const log = document.getElementById("log");

ws.onmessage = (event) => {
  const li = document.createElement("li");
  li.textContent = event.data;      
  log.appendChild(li);
};

document.getElementById("form").onsubmit = (e) => {
  e.preventDefault();
  const box = document.getElementById("box");
  if (box.value) ws.send(box.value);
  box.value = "";
};