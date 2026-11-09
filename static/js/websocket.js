const username = localStorage.getItem("Username");
const proto = location.protocol === "https:" ? "wss" : "ws";
const url = `${proto}://${location.host}/ws/${encodeURIComponent(username)}`;

const log = document.getElementById("log");

const ws = new WebSocket(url);

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  const li = document.createElement("li");
  const name = document.createElement("strong");
  name.textContent = `${data.username}:`;

  const message = document.createElement("span");
  message.textContent = data.message;

  li.append(name, message);
      
  log.appendChild(li);

  

};

document.getElementById("form").onsubmit = (e) => {
  e.preventDefault();
  const box = document.getElementById("box");
  if (box.value) ws.send(box.value);
  box.value = "";
};